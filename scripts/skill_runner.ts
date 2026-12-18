import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
