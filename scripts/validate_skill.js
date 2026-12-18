#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
