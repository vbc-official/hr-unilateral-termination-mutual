#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="063"
SKILL_SLUG="hr-unilateral-termination-mutual"
REPO_URL="https://github.com/vbc-official/hr-unilateral-termination-mutual.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Loại HĐLĐ hiện tại và lý do chấm dứt" "HĐLĐ không xác định thời hạn, xác định thời hạn hay dưới 12 tháng; lý do đơn phương hoặc thỏa thuận."
  printf '  - %s: %s\n' "Hồ sơ chứng minh căn cứ (nếu NSDLĐ đơn phương)" "Quy chế đánh giá mức độ hoàn thành công việc và kết quả đánh giá không đạt; hoặc xác nhận nghỉ ốm quá 12/6 tháng."
  printf '  - %s: %s\n' "Thời điểm dự kiến chấm dứt" "Kiểm tra mốc 45 ngày, 30 ngày hoặc 03 ngày làm việc báo trước."
  printf '  - %s: %s\n' "Các khoản thanh toán và hỗ trợ" "Lương còn lại, phép năm chưa nghỉ, trợ cấp thôi việc/mất việc (nếu có), khoản hỗ trợ thỏa thuận thêm (Ex-gratia)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Thông báo đơn phương chấm dứt HĐLĐ (hoặc Thỏa thuận chấm dứt HĐLĐ song phương)."
  printf '%s\n' "2. [ ] Quyết định chấm dứt HĐLĐ đúng căn cứ pháp lý."
  printf '%s\n' "3. [ ] Bảng quyết toán lương, phép năm và trợ cấp nghỉ việc hoàn tất trong 14 ngày làm việc."
  printf '%s\n' "4. [ ] Hồ sơ báo giảm BHXH, xác nhận thời gian đóng BHXH và chứng từ khấu trừ thuế TNCN."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
