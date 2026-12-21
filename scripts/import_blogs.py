import json
import re
from datetime import datetime, timedelta, timezone
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parent.parent
EXCEL_PATH = ROOT / "BuildNest_80_Blogs.xlsx"
OUTPUT_PATH = ROOT / "src" / "data" / "generatedBlogs.json"

IST = timezone(timedelta(hours=5, minutes=30))

CATEGORY_MAP = {
    "A: Architecture & House Planning": (
        "House Architecture",
        "architecture",
        [
            "/images/blog/cat-a-architecture-planning.webp",
            "/images/blog/mix-01-duplex-exterior.webp",
            "/images/blog/mix-04-bim-studio.webp",
            "/images/blog/architecture.webp",
            "/images/blog/project_1.webp",
        ],
    ),
    "A2: Architectural Design & Space Planning": (
        "House Architecture",
        "architecture",
        [
            "/images/blog/cat-a2-spatial-design.webp",
            "/images/blog/mix-02-vastu-foyer.webp",
            "/images/blog/mix-03-staircase-daylight.webp",
            "/images/blog/hero_bg.webp",
            "/images/blog/project_2.webp",
        ],
    ),
    "B: House Construction & Engineering": (
        "Complete House Construction",
        "construction",
        [
            "/images/blog/cat-b-construction-engineering.webp",
            "/images/blog/mix-05-foundation-rebar.webp",
            "/images/blog/mix-06-slab-curing.webp",
            "/images/blog/construction.webp",
            "/images/blog/turnkey.webp",
        ],
    ),
    "B2: Construction Materials, Methods & Site Execution": (
        "Complete House Construction",
        "construction",
        [
            "/images/blog/cat-b2-materials-methods.webp",
            "/images/blog/mix-07-aac-masonry.webp",
            "/images/blog/mix-08-terrace-waterproofing.webp",
            "/images/blog/project_management.webp",
        ],
    ),
    "C: Interior Design & Home Improvement": (
        "Home Interiors",
        "interiors",
        [
            "/images/blog/cat-c-interior-design.webp",
            "/images/blog/mix-09-master-bedroom.webp",
            "/images/blog/mix-10-luxury-bathroom.webp",
            "/images/blog/interior.webp",
        ],
    ),
    "C2: Interior Design, Materials & Specifications": (
        "Home Interiors",
        "interiors",
        [
            "/images/blog/cat-c2-interior-specs.webp",
            "/images/blog/mix-11-walkin-wardrobe.webp",
            "/images/blog/mix-12-ceiling-lighting.webp",
            "/images/blog/project_3.webp",
        ],
    ),
    "D: Approvals, Planning & Property Knowledge": (
        "Building Tech & Quality",
        "technology",
        [
            "/images/blog/cat-d-approvals-property.webp",
            "/images/blog/mix-13-plot-survey.webp",
            "/images/blog/liaisoning.webp",
            "/images/blog/project_management.webp",
        ],
    ),
    "D2: Property Planning, Building Services & Technical": (
        "Building Tech & Quality",
        "technology",
        [
            "/images/blog/cat-d2-building-services.webp",
            "/images/blog/mix-04-bim-studio.webp",
            "/images/blog/mix-08-terrace-waterproofing.webp",
            "/images/blog/project_4.webp",
        ],
    ),
    "E: Specialised Design, Renovation & Sustainability": (
        "Summer Cooling & Vastu",
        "sustainability",
        [
            "/images/blog/cat-e-renovation-facade.webp",
            "/images/blog/renovation.webp",
            "/images/blog/mix-02-vastu-foyer.webp",
            "/images/blog/project_2.webp",
        ],
    ),
    "E2: Renovation, Sustainability & Property Value": (
        "Summer Cooling & Vastu",
        "sustainability",
        [
            "/images/blog/cat-e2-sustainability-value.webp",
            "/images/blog/mix-01-duplex-exterior.webp",
            "/images/blog/mix-03-staircase-daylight.webp",
            "/images/blog/project_3.webp",
        ],
    ),
}

DEFAULT_AUTHOR = {
    "name": "Rohan Shahoo",
    "role": "Principal Architect & Founder",
    "avatar": "/images/blog/about_detail.webp",
}


def strip_markdown_inline(text: str) -> str:
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"\*([^*]+)\*", r"\1", text)
    return text.strip()


def truncate_clean(text: str, limit: int) -> str:
    clean = strip_markdown_inline(text)
    if len(clean) <= limit:
        return clean
    cut = clean[:limit].rsplit(" ", 1)[0].rstrip(".,;:")
    return f"{cut}..."


def parse_table_row(line: str) -> list[str]:
    stripped = line.strip()
    if stripped.startswith("|"):
        stripped = stripped[1:]
    if stripped.endswith("|"):
        stripped = stripped[:-1]
    return [cell.strip() for cell in stripped.split("|")]


def is_table_separator(line: str) -> bool:
    cells = parse_table_row(line)
    return bool(cells) and all(re.match(r"^:?-{2,}:?$", c) for c in cells)


def parse_markdown_blocks(md_text: str) -> list[dict]:
    lines = md_text.replace("\r\n", "\n").split("\n")
    blocks: list[dict] = []
    i = 0
    n = len(lines)

    while i < n:
        line = lines[i].strip()

        if not line:
            i += 1
            continue

        # Skip top-level H1 (already rendered as page title)
        if line.startswith("# ") and not line.startswith("## "):
            i += 1
            continue

        # Headings (## or ###)
        if line.startswith("## ") or line.startswith("### "):
            heading_text = re.sub(r"^#{2,3}\s+", "", line).strip()
            blocks.append({"type": "heading", "text": heading_text})
            i += 1
            continue

        # Markdown table
        if line.startswith("|") and i + 1 < n and is_table_separator(lines[i + 1]):
            headers = parse_table_row(line)
            i += 2  # skip header and separator
            rows = []
            while i < n and lines[i].strip().startswith("|"):
                rows.append(parse_table_row(lines[i]))
                i += 1
            blocks.append({"type": "table", "headers": headers, "rows": rows})
            continue

        # Blockquote
        if line.startswith("> "):
            quote_lines = []
            while i < n and lines[i].strip().startswith("> "):
                quote_lines.append(lines[i].strip()[2:].strip())
                i += 1
            blocks.append({"type": "quote", "text": " ".join(quote_lines)})
            continue

        # Bullet or numbered list
        if re.match(r"^([-*]|\d+\.)\s+", line):
            items: list[str] = []
            while i < n:
                cur_raw = lines[i]
                cur = cur_raw.strip()
                if not cur:
                    # Check if list continues after blank line
                    if i + 1 < n and re.match(r"^([-*]|\d+\.)\s+", lines[i + 1].strip()):
                        i += 1
                        continue
                    break
                if re.match(r"^([-*]|\d+\.)\s+", cur):
                    item_text = re.sub(r"^([-*]|\d+\.)\s+", "", cur).strip()
                    items.append(item_text)
                    i += 1
                elif cur_raw.startswith("  ") and items and not cur.startswith("|"):
                    # Indented continuation line (e.g. FAQ answer or nested detail)
                    items[-1] = f"{items[-1]} {cur}"
                    i += 1
                else:
                    break
            blocks.append({"type": "list", "items": items})
            continue

        # Italic note callout (*Note: ...*)
        if line.startswith("*Note:") and line.endswith("*"):
            blocks.append({"type": "callout", "text": line.strip("*").strip()})
            i += 1
            continue

        # Regular paragraph
        para_lines = []
        while i < n:
            cur = lines[i].strip()
            if (
                not cur
                or cur.startswith("#")
                or cur.startswith("|")
                or cur.startswith("> ")
                or re.match(r"^([-*]|\d+\.)\s+", cur)
            ):
                break
            para_lines.append(cur)
            i += 1
        if para_lines:
            blocks.append({"type": "paragraph", "text": " ".join(para_lines)})

    return blocks


def compute_schedule_date(index_zero_based: int, today_date: datetime.date) -> datetime.date:
    """
    First 40 posts (0..39): spread evenly across past 90 days up to today.
    Next 40 posts (40..79): scheduled every 5 days starting +5 days from today.
    """
    if index_zero_based < 40:
        offset_days = round(-90 + (90 * index_zero_based) / 39)
    else:
        offset_days = 5 * (index_zero_based - 39)
    return today_date + timedelta(days=offset_days)


def main() -> None:
    wb = openpyxl.load_workbook(EXCEL_PATH, read_only=True)
    ws = wb["Blog Plan"]
    today_ist = datetime.now(IST).date()

    posts = []
    rows = list(ws.iter_rows(min_row=2, values_only=True))
    cat_counters: dict[str, int] = {}
    prev_image: str | None = None

    for idx, row in enumerate(rows):
        if not row or not row[3] or not row[4]:
            continue

        raw_category = str(row[2] or "").strip()
        title = str(row[3]).strip()
        slug = str(row[4]).strip()
        primary_keyword = str(row[6] or "").strip()
        search_intent = str(row[7] or "").strip()
        content_md = str(row[14] or "").strip()

        cat_label, cat_tag, image_pool = CATEGORY_MAP.get(
            raw_category,
            (
                "House Architecture",
                "architecture",
                ["/images/blog/cat-a-architecture-planning.webp"],
            ),
        )

        # Mix and match across the category's image pool, avoiding consecutive duplicates
        cat_idx = cat_counters.get(raw_category, 0)
        hero_image = image_pool[cat_idx % len(image_pool)]
        if hero_image == prev_image and len(image_pool) > 1:
            hero_image = image_pool[(cat_idx + 1) % len(image_pool)]
        cat_counters[raw_category] = cat_idx + 1
        prev_image = hero_image

        blocks = parse_markdown_blocks(content_md)
        first_para = next((b["text"] for b in blocks if b["type"] == "paragraph"), title)
        subtitle = truncate_clean(first_para, 155)
        excerpt = truncate_clean(first_para, 185)

        word_count = len(content_md.split())
        read_minutes = max(3, round(word_count / 200))

        sched_date = compute_schedule_date(idx, today_ist)
        publish_date_iso = sched_date.strftime("%Y-%m-%d")
        publish_date_display = sched_date.strftime("%B %d, %Y").replace(" 0", " ")

        tags = [t for t in [primary_keyword, "Nagpur Homes", cat_label] if t]

        post = {
            "id": f"blog-{idx + 1}",
            "slug": slug,
            "title": title,
            "subtitle": subtitle,
            "excerpt": excerpt,
            "category": cat_label,
            "categoryTag": cat_tag,
            "readTime": f"{read_minutes} min read",
            "publishDate": publish_date_display,
            "publishDateISO": publish_date_iso,
            "author": DEFAULT_AUTHOR,
            "heroImage": hero_image,
            "tags": tags,
            "featured": idx == 39,
            "searchIntent": search_intent,
            "content": blocks,
        }
        posts.append(post)

    OUTPUT_PATH.write_text(json.dumps(posts, indent=2, ensure_ascii=False), encoding="utf-8")

    past_count = sum(1 for p in posts if p["publishDateISO"] <= today_ist.strftime("%Y-%m-%d"))
    future_count = len(posts) - past_count
    print(f"Generated {len(posts)} posts -> {OUTPUT_PATH}")
    print(f"Today (IST): {today_ist} | Published now: {past_count} | Scheduled future: {future_count}")
    if posts:
        print(f"First past: {posts[0]['publishDateISO']} | Last past: {posts[39]['publishDateISO']}")
        print(f"First future: {posts[40]['publishDateISO']} | Last future: {posts[-1]['publishDateISO']}")


if __name__ == "__main__":
    main()
