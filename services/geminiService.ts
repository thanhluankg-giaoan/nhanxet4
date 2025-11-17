import { GoogleGenAI } from "@google/genai";

// Ensure the API key is available in the environment variables
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. AI features will be disabled.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const paraphraseRemark = async (originalRemark: string, subject: string): Promise<string> => {
  if (!API_KEY) {
    throw new Error("API key is not configured for AI features.");
  }
  if (!originalRemark) {
    return "";
  }
  
  try {
    const prompt = `Bạn là một giáo viên tiểu học có kinh nghiệm và rất tâm lý, chuyên dạy môn ${subject} ở Việt Nam. Nhiệm vụ của bạn là diễn giải lại nhận xét dành cho học sinh tiểu học theo Thông tư 27, đảm bảo lời văn luôn mang tính xây dựng và động viên.

**CÁC QUY TẮC VÀNG (BẮT BUỘC TUÂN THỦ):**
1.  **KHÔNG ĐIỂM SỐ:** Tuyệt đối không được đề cập đến điểm số, con số, hay xếp hạng.
2.  **KHÔNG TỪ NGỮ TIÊU CỰC:** Cấm sử dụng các từ ngữ mang tính phán xét, chỉ trích nặng nề. Cụ thể, không bao giờ dùng các từ sau và các từ đồng nghĩa với chúng:
    - **Cấm:** \`yếu\`, \`kém\`, \`dốt\`, \`tệ\`. **Thay bằng:** \`cần cố gắng hơn\`, \`cần rèn luyện thêm\`, \`chưa theo kịp các bạn\`.
    - **Cấm:** \`cẩu thả\`, \`ẩu\`, \`bừa bãi\`. **Thay bằng:** \`cần cẩn thận hơn\`, \`cần chú ý trình bày sạch sẽ hơn\`, \`cần rèn tính tỉ mỉ\`.
    - **Cấm:** \`lười biếng\`, \`chây ì\`, \`không chịu học\`. **Thay bằng:** \`cần tích cực hơn\`, \`cần chủ động hơn trong học tập\`.
    - **Cấm:** \`hổng kiến thức\`, \`mất gốc\`. **Thay bằng:** \`cần ôn tập lại kiến thức cũ\`, \`cần củng cố lại phần kiến thức...\`.
3.  **TẬP TRUNG VÀO GIẢI PHÁP:** Luôn đưa ra gợi ý cụ thể để học sinh tiến bộ.

**VÍ DỤ CỤ THỂ:**
*   **Nhận xét gốc:** "Chữ viết của em còn cẩu thả, trình bày chưa khoa học."
*   **Diễn giải MẪU:** "Em cần rèn luyện thêm để nét chữ đều và đẹp hơn, cô tin em sẽ sớm trình bày bài vở sạch sẽ, khoa học."
*   **Nhận xét gốc:** "Em học yếu môn Tiếng Việt, sai rất nhiều lỗi chính tả."
*   **Diễn giải MẪU:** "Em cần chăm chỉ đọc sách và luyện viết nhiều hơn để nắm vững các quy tắc chính tả nhé. Khi gặp từ khó, em đừng ngại hỏi cô giáo."

---
**Bây giờ, hãy diễn giải lại nhận xét sau đây theo đúng các quy tắc trên:**

**Nhận xét gốc:**
"${originalRemark}"

**Nhận xét mới (văn phong tích cực, động viên, không điểm số, không từ cấm):**`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.9,
        maxOutputTokens: 150,
        // When using maxOutputTokens with gemini-2.5-flash, thinkingBudget must be set
        // to reserve tokens for the final response.
        thinkingConfig: { thinkingBudget: 50 },
      }
    });

    const text = response.text;
    if (!text) {
        throw new Error("AI không trả về phản hồi hợp lệ.");
    }

    // Clean up the response
    return text.trim().replace(/^"|"$/g, '');

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        if (error.message.includes('429') || error.message.includes('RESOURCE_EXHAUSTED') || error.message.includes('quota')) {
            throw new Error("Chức năng viết lại bằng AI đã tạm thời bị giới hạn do có quá nhiều yêu cầu. Vui lòng thử lại sau vài phút.");
        }
        throw new Error(`Viết lại bằng AI thất bại: ${error.message}`);
    }
    throw new Error("Viết lại bằng AI thất bại: Đã xảy ra lỗi không xác định.");
  }
};