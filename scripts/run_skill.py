#!/usr/bin/env python3
"""Python runner and input validator for hr-unilateral-termination-mutual."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "063",
  "slug": "hr-unilateral-termination-mutual",
  "title": "Chấm dứt HĐLĐ đơn phương và Thỏa thuận thanh lý hợp đồng",
  "description": "Hướng dẫn thực hiện chấm dứt HĐLĐ đơn phương đúng căn cứ và thời hạn báo trước theo Bộ luật Lao động 2019, hoặc soạn thảo Thỏa thuận chấm dứt HĐLĐ (Mutual Termination) an toàn, triệt tiêu rủi ro kiện tụng.",
  "category": "Nhân sự, Lao động, Lương & BHXH 2026",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Loại HĐLĐ hiện tại và lý do chấm dứt",
      "detail": "HĐLĐ không xác định thời hạn, xác định thời hạn hay dưới 12 tháng; lý do đơn phương hoặc thỏa thuận."
    },
    {
      "field": "Hồ sơ chứng minh căn cứ (nếu NSDLĐ đơn phương)",
      "detail": "Quy chế đánh giá mức độ hoàn thành công việc và kết quả đánh giá không đạt; hoặc xác nhận nghỉ ốm quá 12/6 tháng."
    },
    {
      "field": "Thời điểm dự kiến chấm dứt",
      "detail": "Kiểm tra mốc 45 ngày, 30 ngày hoặc 03 ngày làm việc báo trước."
    },
    {
      "field": "Các khoản thanh toán và hỗ trợ",
      "detail": "Lương còn lại, phép năm chưa nghỉ, trợ cấp thôi việc/mất việc (nếu có), khoản hỗ trợ thỏa thuận thêm (Ex-gratia)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra điều kiện cấm đơn phương và lựa chọn phương án",
      "actions": [
        "Xác minh NLĐ không thuộc trường hợp cấm NSDLĐ đơn phương (đang ốm đau điều trị chưa quá ngưỡng, đang nghỉ phép/nghỉ việc riêng được đồng ý, lao động nữ mang thai/nghỉ thai sản/nuôi con dưới 12 tháng tuổi).",
        "Đánh giá chứng cứ: Nếu không đủ chứng cứ vững chắc cho Điều 36 (ví dụ thiếu Quy chế đánh giá KPI đã tham khảo ý kiến đại diện NLĐ), ưu tiên chuyển sang phương án Thỏa thuận chấm dứt HĐLĐ (Điều 34.3)."
      ]
    },
    {
      "stepTitle": "Tuân thủ thời hạn báo trước (nếu đơn phương)",
      "actions": [
        "Báo trước ít nhất 45 ngày (HĐLĐ không xác định thời hạn), 30 ngày (HĐLĐ xác định thời hạn từ 12-36 tháng), 03 ngày làm việc (HĐLĐ dưới 12 tháng hoặc ốm đau kéo dài).",
        "Gửi Thông báo chấm dứt HĐLĐ bằng văn bản có xác nhận đã nhận của NLĐ."
      ]
    },
    {
      "stepTitle": "Soạn thảo Thỏa thuận chấm dứt HĐLĐ (nếu chọn phương án thỏa thuận)",
      "actions": [
        "Ghi rõ ngày chấm dứt, tổng số tiền thanh toán (tách rõ phần bắt buộc theo luật và phần hỗ trợ thêm nếu có), nghĩa vụ bàn giao công việc và tài sản.",
        "Bổ sung điều khoản cam kết bảo mật thông tin, không khiếu kiện/tranh chấp về sau (Release & Waiver) và miễn trừ trách nhiệm thuế TNCN nếu có phát sinh."
      ]
    },
    {
      "stepTitle": "Ban hành Quyết định chấm dứt HĐLĐ và chốt nghĩa vụ tài chính",
      "actions": [
        "Ban hành Quyết định chấm dứt HĐLĐ (ghi rõ căn cứ Điều 34.3 hoặc Điều 36 BLLĐ 2019).",
        "Thanh toán đầy đủ mọi khoản tiền liên quan trong thời hạn 14 ngày làm việc kể từ ngày chấm dứt HĐLĐ (tối đa 30 ngày trong trường hợp đặc biệt theo Điều 48)."
      ]
    },
    {
      "stepTitle": "Hoàn tất thủ tục BHXH và trả giấy tờ cho NLĐ",
      "actions": [
        "Thực hiện báo giảm BHXH và hoàn tất thủ tục xác nhận thời gian đóng BHXH (chốt sổ).",
        "Trả lại bản chính giấy tờ (nếu có giữ) và cấp các giấy tờ xác nhận quá trình làm việc, chứng từ khấu trừ thuế TNCN theo yêu cầu."
      ]
    }
  ],
  "rules": [
    "Thời hạn báo trước chuẩn: 45 ngày (HĐLĐ không xác định thời hạn); 30 ngày (HĐLĐ 12-36 tháng); 03 ngày làm việc (HĐLĐ < 12 tháng hoặc NLĐ ốm đau hết hạn luật định).",
    "Thời hạn thanh toán cuối cùng: Trong vòng 14 ngày làm việc kể từ ngày chấm dứt HĐLĐ (trừ trường hợp đặc biệt không quá 30 ngày).",
    "Hậu quả đơn phương chấm dứt trái luật (Điều 41): Phải nhận NLĐ trở lại làm việc, trả đủ tiền lương, BHXH trong những ngày không được làm việc + bồi thường ít nhất 02 tháng lương (+ 02 tháng nữa nếu NLĐ không muốn quay lại và NSDLĐ đồng ý)."
  ],
  "pitfalls": [
    "Đơn phương chấm dứt với lý do 'không hoàn thành công việc' nhưng doanh nghiệp chưa từng ban hành Quy chế đánh giá mức độ hoàn thành công việc hợp lệ.",
    "Nhầm lẫn ngày dương lịch với ngày làm việc khi tính hạn báo trước 03 ngày làm việc hoặc hạn thanh toán 14 ngày làm việc.",
    "Ép NLĐ ký đơn xin nghỉ việc hoặc thỏa thuận thanh lý trong tình trạng không tự nguyện có ghi âm/chứng cứ gây vô hiệu."
  ],
  "checklist": [
    "Thông báo đơn phương chấm dứt HĐLĐ (hoặc Thỏa thuận chấm dứt HĐLĐ song phương).",
    "Quyết định chấm dứt HĐLĐ đúng căn cứ pháp lý.",
    "Bảng quyết toán lương, phép năm và trợ cấp nghỉ việc hoàn tất trong 14 ngày làm việc.",
    "Hồ sơ báo giảm BHXH, xác nhận thời gian đóng BHXH và chứng từ khấu trừ thuế TNCN."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
