
import { PerformanceLevel } from './types';

export const TERMS = ['Học kỳ 1', 'Học kỳ 2', 'Cả năm'];
export const SUBJECTS = [
    'Toán', 
    'Tiếng Việt', 
    'Ngoại ngữ (Tiếng Anh)', 
    'Đạo đức', 
    'Tự nhiên & Xã hội', 
    'Lịch sử & Địa lí', 
    'Khoa học', 
    'Tin học',
    'Công nghệ',
    'Giáo dục thể chất', 
    'Âm nhạc', 
    'Mĩ thuật', 
    'Hoạt động trải nghiệm'
];
export const LOCAL_STORAGE_TEMPLATES_KEY = 'customRemarkTemplates';

export const DEFAULT_REMARK_TEMPLATES: Record<string, Record<PerformanceLevel, string[]>> = {
  'Toán': {
    'A': [
      "Em có tiến bộ rõ rệt trong môn Toán: em nắm vững các phép tính và giải tốt các bài toán có lời văn. Tiếp tục phát huy thái độ hăng hái khi làm bài.",
      "Em hoàn thành xuất sắc các dạng toán trong chương trình, làm bài tỉ mỉ, có phương pháp. Khuyến khích em tham gia các thử thách toán để nâng cao tư duy.",
      "Em thể hiện khả năng tư duy logic và tính toán rất tốt. Em luôn chủ động, sáng tạo trong việc tìm ra lời giải và hoàn thành xuất sắc các bài tập.",
      "Em nắm vững kiến thức, vận dụng linh hoạt vào giải quyết các bài tập phức tạp. Thái độ học tập nghiêm túc và cẩn thận của em là một tấm gương sáng.",
    ],
    'B': [
      "Em học tốt môn Toán, biết áp dụng phương pháp tính; cần luyện thêm các dạng toán suy luận để nâng cao tốc độ và độ chính xác.",
      "Kết quả môn Toán đạt tốt; đôi lúc còn sai sót ở những bài toán có nhiều bước tính, em cần đọc kỹ đề và kiểm tra lại bài làm cẩn thận hơn.",
      "Em nắm bắt kiến thức tốt, kết quả học tập phản ánh đúng nỗ lực của em. Cần mạnh dạn hơn trong việc đặt câu hỏi để hiểu sâu bài học.",
      "Năng lực tính toán của em khá ổn định. Em nên tăng cường luyện tập các bài toán nâng cao để phát triển thêm khả năng tư duy.",
    ],
    'C': [
      "Em đã đạt yêu cầu cơ bản của môn Toán, một số kiến thức đã nắm nhưng còn chậm khi giải bài. Giáo viên đề nghị em dành thêm 15 phút luyện tập mỗi ngày.",
      "Em biết làm nhiều dạng bài nhưng còn thiếu sự chắc chắn trong các bước giải; cần ôn tập lại các phép tính cơ bản và cách trình bày bài toán có lời văn.",
      "Kết quả học tập cho thấy em cần cố gắng hơn. Em nên xem lại các kiến thức nền tảng và nhờ thầy cô, bạn bè giúp đỡ khi gặp bài khó.",
      "Em đã có cố gắng nhưng kết quả chưa như mong đợi. Cần tập trung hơn trong giờ học và hoàn thành đầy đủ bài tập về nhà.",
    ],
    'D': [
      "Kết quả môn Toán còn thấp; em chưa thành thạo các phép tính cơ bản và hay nhầm lẫn khi đọc đề. Yêu cầu phụ huynh quan tâm, hỗ trợ em luyện tập thêm tại nhà.",
      "Em cần củng cố lại kiến thức nền tảng như bảng cửu chương, các phép cộng trừ. Giáo viên sẽ quan tâm kèm cặp thêm cho em trong các giờ hỗ trợ.",
      "Kết quả học tập còn hạn chế. Em gặp nhiều khó khăn trong việc tiếp thu kiến thức và cần có kế hoạch học tập cụ thể cùng sự giúp đỡ từ gia đình.",
      "Em học chưa tốt môn Toán, thường xuyên không hoàn thành bài tập. Em cần thay đổi thái độ học tập và nỗ lực nhiều hơn nữa.",
    ]
  },
  'Tiếng Việt': {
    'A': [
        "Em đọc to, rõ ràng, diễn cảm và hiểu sâu sắc nội dung văn bản. Chữ viết đẹp, trình bày sạch sẽ, bài văn giàu hình ảnh và cảm xúc.",
        "Em có năng khiếu đặc biệt với môn Tiếng Việt. Vốn từ của em phong phú, khả năng viết lách sáng tạo và logic.",
        "Em luôn là người phát biểu xây dựng bài sôi nổi nhất lớp. Các bài kiểm tra đọc hiểu và chính tả đều đạt điểm tối đa.",
        "Khả năng cảm thụ văn học của em rất tốt. Em viết được những đoạn văn hay, thể hiện được suy nghĩ và tình cảm của riêng mình.",
    ],
    'B': [
        "Em đọc khá trôi chảy, hiểu được nội dung chính của bài. Cần rèn luyện thêm để đọc diễn cảm hơn. Bài viết có ý tưởng nhưng cần trau chuốt hơn về câu từ.",
        "Em nắm vững các quy tắc ngữ pháp và chính tả. Em nên đọc thêm nhiều sách để mở rộng vốn từ và học hỏi cách hành văn.",
        "Chữ viết của em tương đối rõ ràng, sạch sẽ. Em đã biết cách viết câu có đủ chủ ngữ, vị ngữ nhưng cần luyện tập để viết các câu dài và phức tạp hơn.",
        "Em tích cực tham gia các hoạt động học tập, tuy nhiên cần mạnh dạn hơn trong việc trình bày quan điểm cá nhân.",
    ],
    'C': [
        "Em đọc còn ngắc ngứ, chưa thực sự tập trung vào nội dung. Cần luyện đọc nhiều hơn ở nhà. Bài viết còn sơ sài, sai nhiều lỗi chính tả.",
        "Kiến thức về từ loại và câu của em còn hổng. Em cần ôn tập lại và chú ý lắng nghe thầy cô giảng bài hơn.",
        "Chữ viết của em chưa đúng mẫu, trình bày chưa khoa học. Em cần rèn luyện tính cẩn thận khi viết bài.",
        "Em còn rụt rè, ít phát biểu. Giáo viên khuyến khích em tích cực hơn trong các giờ học nhóm.",
    ],
    'D': [
        "Em đọc rất chậm, phát âm sai nhiều từ, dẫn đến không hiểu nội dung. Gia đình cần phối hợp với nhà trường để giúp đỡ em.",
        "Em mất kiến thức cơ bản về Tiếng Việt. Em gần như không viết được một câu hoàn chỉnh và sai rất nhiều lỗi chính tả.",
        "Thái độ học tập môn Tiếng Việt của em chưa tốt, em thường không làm bài tập và không chú ý trong giờ học.",
        "Khả năng nghe, nói, đọc, viết của em đều rất yếu. Em cần một kế hoạch phụ đạo đặc biệt để có thể theo kịp các bạn.",
    ]
  },
  'Ngoại ngữ (Tiếng Anh)': {
    'A': [
      "Em có năng khiếu học ngoại ngữ, phát âm chuẩn, ngữ điệu tự nhiên. Em tự tin giao tiếp và có vốn từ vựng phong phú.",
      "Em hoàn thành xuất sắc các bài tập ngữ pháp và đọc hiểu, thể hiện năng lực vượt trội của mình trong môn học.",
      "Khả năng nghe và nói Tiếng Anh của em rất tốt. Em luôn tích cực tham gia các hoạt động giao tiếp trong lớp.",
      "Em không chỉ nắm vững kiến thức mà còn chủ động tìm tòi, học hỏi thêm. Em là một tấm gương về tinh thần tự học."
    ],
    'B': [
      "Em nắm vững kiến thức cơ bản, có thể giao tiếp ở mức độ đơn giản. Cần mạnh dạn và luyện tập phát âm nhiều hơn.",
      "Em hiểu bài và làm tốt các bài tập ngữ pháp. Tuy nhiên, kỹ năng viết còn cần cải thiện để câu văn mạch lạc hơn.",
      "Vốn từ vựng của em khá tốt. Em nên luyện nghe thường xuyên để cải thiện khả năng phản xạ trong giao tiếp.",
      "Kết quả học tập môn Tiếng Anh của em đạt loại tốt. Em cần tích cực phát biểu và tham gia các hoạt động cặp/nhóm."
    ],
    'C': [
      "Em đã có cố gắng nhưng còn nhút nhát trong giao tiếp. Cần ôn lại từ vựng và các cấu trúc câu cơ bản.",
      "Kết quả học tập cho thấy em cần tập trung hơn. Em còn hay mắc lỗi ngữ pháp và phát âm chưa chính xác.",
      "Em cần dành nhiều thời gian hơn cho việc học từ mới và luyện nghe. Giáo viên khuyến khích em sử dụng các ứng dụng học tập.",
      "Em hiểu bài ở mức độ cơ bản nhưng chưa vận dụng tốt. Cần chăm chỉ làm bài tập về nhà hơn."
    ],
    'D': [
      "Kiến thức Tiếng Anh của em còn rất yếu, đặc biệt là ngữ pháp và từ vựng. Em gần như không thể tham gia vào các hoạt động giao tiếp.",
      "Kết quả học tập rất thấp. Em chưa có ý thức tự giác học bài, thường xuyên không thuộc từ mới và không làm bài tập.",
      "Em phát âm sai nhiều, rất ngại nói. Gia đình cần quan tâm, tạo điều kiện cho em tiếp xúc với Tiếng Anh nhiều hơn.",
      "Em cần sự hỗ trợ đặc biệt để theo kịp chương trình. Cần bắt đầu lại từ những kiến thức nền tảng nhất."
    ]
  },
  'Đạo đức': {
    'A': [
      "Em là một học sinh ngoan, lễ phép với thầy cô và hòa đồng với bạn bè. Em luôn thực hiện tốt nội quy của trường, lớp.",
      "Em có ý thức trách nhiệm cao, biết giúp đỡ bạn bè và tham gia tích cực các hoạt động tập thể. Em là tấm gương sáng về đạo đức.",
      "Em biết phân biệt đúng sai, có lòng nhân ái, và luôn thể hiện sự quan tâm đến mọi người xung quanh.",
      "Em luôn trung thực trong học tập và sinh hoạt. Phẩm chất đạo đức của em rất đáng khen ngợi."
    ],
    'B': [
      "Em ngoan ngoãn, vâng lời thầy cô. Em cần mạnh dạn hơn trong việc bày tỏ quan điểm và giúp đỡ bạn bè.",
      "Em thực hiện khá tốt các quy định của lớp, đôi khi còn quên trật tự trong giờ học. Cần chú ý hơn.",
      "Em có ý thức tốt về hành vi của mình nhưng cần chủ động hơn trong các hoạt động chung của lớp.",
      "Em biết quan tâm đến người khác nhưng cần thể hiện điều đó một cách tích cực hơn."
    ],
    'C': [
      "Em đã có tiến bộ trong việc thực hiện nội quy, tuy nhiên đôi lúc còn nói chuyện riêng. Cần cố gắng giữ trật tự tốt hơn.",
      "Em cần chú ý hơn đến lời nói và hành động của mình để không làm ảnh hưởng đến bạn bè.",
      "Em cần rèn luyện thêm tính trung thực và lòng biết ơn. Cần tích cực tham gia các hoạt động tập thể.",
      "Em có thái độ chưa thực sự nghiêm túc, cần cố gắng hơn trong việc rèn luyện đạo đức."
    ],
    'D': [
      "Em thường xuyên vi phạm nội quy lớp học, chưa lễ phép với người lớn. Cần có sự phối hợp giáo dục từ gia đình.",
      "Em chưa có ý thức tập thể, hay gây mất đoàn kết với bạn bè. Cần rèn luyện lại thái độ và hành vi.",
      "Em chưa trung thực, còn nói dối. Cần được uốn nắn kịp thời về phẩm chất đạo đức.",
      "Thái độ và hành vi của em chưa phù hợp. Giáo viên và gia đình cần quan tâm, giáo dục em nhiều hơn."
    ]
  },
  'Tự nhiên & Xã hội': {
    'A': [
      "Em có kiến thức tốt về thế giới tự nhiên và xã hội xung quanh. Em ham học hỏi, thích khám phá và đặt ra những câu hỏi thú vị.",
      "Em nắm vững các kiến thức đã học, biết cách quan sát và mô tả các sự vật, hiện tượng một cách khoa học.",
      "Em yêu thiên nhiên, có ý thức bảo vệ môi trường và biết cách ứng xử phù hợp với các tình huống xã hội.",
      "Em luôn hoàn thành xuất sắc các nhiệm vụ học tập, bài làm trình bày sạch sẽ, khoa học."
    ],
    'B': [
      "Em có hiểu biết về bài học, tích cực trả lời câu hỏi của giáo viên. Cần rèn luyện thêm kỹ năng quan sát và ghi chép.",
      "Em nắm được các kiến thức cơ bản. Em nên đọc thêm sách báo để mở rộng hiểu biết về thế giới xung quanh.",
      "Em có thái độ học tập tốt, tuy nhiên cần mạnh dạn trình bày ý kiến của mình hơn nữa.",
      "Kết quả học tập môn này đạt loại tốt. Em cần liên hệ kiến thức đã học với thực tế cuộc sống nhiều hơn."
    ],
    'C': [
      "Em đã nắm được một số kiến thức cơ bản nhưng chưa thực sự sâu. Cần tập trung nghe giảng và ghi bài đầy đủ hơn.",
      "Em còn lúng túng khi trả lời các câu hỏi đòi hỏi sự suy luận. Cần ôn tập và hệ thống lại kiến thức.",
      "Em cần tích cực hơn trong việc tìm hiểu về môi trường tự nhiên và xã hội.",
      "Kết quả học tập ở mức đạt. Em cần cố gắng hơn để nâng cao kết quả."
    ],
    'D': [
      "Em hổng kiến thức cơ bản về tự nhiên và xã hội. Em chưa có sự hứng thú với môn học.",
      "Em thường không hoàn thành bài tập và không chú ý trong giờ học. Thái độ học tập cần thay đổi.",
      "Khả năng quan sát và nhận biết của em còn rất hạn chế. Gia đình cần giúp em tìm hiểu thế giới xung quanh.",
      "Kết quả môn học rất thấp. Em cần sự giúp đỡ đặc biệt để có thể nắm được những kiến thức tối thiểu."
    ]
  },
  'Lịch sử & Địa lí': {
    'A': [
      "Em có sự yêu thích đặc biệt với môn học, nắm vững các sự kiện lịch sử và đặc điểm địa lí. Em có khả năng kể chuyện lịch sử hấp dẫn.",
      "Em có tư duy logic, biết cách liên kết các sự kiện và phân tích bản đồ, biểu đồ tốt. Bài làm luôn đạt điểm cao.",
      "Em không chỉ học thuộc mà còn hiểu sâu sắc bài học, có những liên hệ thực tế thú vị.",
      "Kiến thức của em rất chắc chắn. Em là một học sinh nổi bật trong các giờ học Lịch sử và Địa lí."
    ],
    'B': [
      "Em nắm được các kiến thức cơ bản về lịch sử và địa lí. Em cần rèn luyện thêm kĩ năng ghi nhớ các mốc thời gian và địa danh.",
      "Em có cố gắng trong học tập, hiểu bài. Tuy nhiên, khả năng trình bày vấn đề còn cần mạch lạc hơn.",
      "Kết quả học tập đạt loại tốt. Giáo viên khuyến khích em xem thêm các phim tài liệu để tăng hứng thú học tập.",
      "Em có khả năng đọc bản đồ khá tốt. Cần phát huy hơn nữa ở phần kiến thức lịch sử."
    ],
    'C': [
      "Em còn hay nhầm lẫn giữa các sự kiện lịch sử. Cần hệ thống lại kiến thức bằng sơ đồ tư duy.",
      "Kiến thức địa lí của em còn yếu, chưa xác định được phương hướng trên bản đồ. Cần luyện tập thêm.",
      "Em đã có cố gắng nhưng kết quả chưa cao. Em cần tập trung hơn và ghi chép bài đầy đủ.",
      "Em học ở mức đạt yêu cầu. Cần chăm chỉ hơn trong việc học và làm bài tập."
    ],
    'D': [
      "Em gần như không nắm được kiến thức lịch sử, địa lí. Em không có hứng thú và không tập trung học.",
      "Kết quả kiểm tra rất thấp. Em cần thay đổi thái độ học tập và có kế hoạch ôn tập lại từ đầu.",
      "Em gặp khó khăn trong việc ghi nhớ và tư duy. Gia đình cần đồng hành, giúp đỡ em trong việc học.",
      "Kiến thức của em bị hổng nghiêm trọng. Cần có biện pháp hỗ trợ đặc biệt để em không bị tụt lại phía sau."
    ]
  },
  'Khoa học': {
    'A': [
        "Em có tư duy khoa học tốt, ham thích tìm tòi, khám phá. Em thường xuyên đặt các câu hỏi hay và có những thí nghiệm nhỏ thú vị.",
        "Em nắm vững kiến thức, có khả năng giải thích các hiện tượng khoa học một cách rõ ràng, logic.",
        "Em học rất tốt môn Khoa học, luôn hoàn thành xuất sắc các bài thực hành và báo cáo.",
        "Sự say mê và tinh thần học hỏi của em là một điểm sáng. Em có tiềm năng để phát triển trong lĩnh vực khoa học."
    ],
    'B': [
        "Em hiểu bài và nắm được các kiến thức khoa học cơ bản. Cần rèn luyện thêm khả năng vận dụng kiến thức vào giải quyết các vấn đề thực tiễn.",
        "Em tích cực tham gia các hoạt động thí nghiệm, thực hành. Cần cẩn thận và chính xác hơn trong các thao tác.",
        "Kết quả học tập đạt loại tốt. Em nên đọc thêm sách khoa học thường thức để mở mang kiến thức.",
        "Em có tiến bộ trong môn học, tuy nhiên cần mạnh dạn hơn trong việc trình bày các ý tưởng của mình."
    ],
    'C': [
        "Em còn gặp khó khăn trong việc hiểu các khái niệm khoa học trừu tượng. Cần xem lại bài và nhờ bạn bè, thầy cô giúp đỡ.",
        "Kiến thức của em chưa vững, còn hay quên. Em cần có phương pháp học tập hiệu quả hơn.",
        "Em chưa thực sự hứng thú với các hoạt động khám phá khoa học. Cần được khơi gợi niềm đam mê nhiều hơn.",
        "Kết quả ở mức đạt. Em cần cố gắng tập trung và ghi nhớ các kiến thức trọng tâm của bài học."
    ],
    'D': [
        "Em mất gốc kiến thức khoa học. Em không hiểu bài và không thể tham gia vào các hoạt động học tập.",
        "Thái độ học tập của em chưa tốt, em lơ là và không làm bài tập. Kết quả kiểm tra rất kém.",
        "Khả năng quan sát và tư duy logic của em rất hạn chế. Cần có sự kèm cặp sát sao từ giáo viên và gia đình.",
        "Em cần được phụ đạo lại toàn bộ kiến thức khoa học từ đầu để có thể tiếp tục chương trình."
    ]
  },
  'Tin học': {
    'A': [
      "Em sử dụng máy tính thành thạo, nắm vững các kỹ năng tin học văn phòng cơ bản và có tư duy logic tốt.",
      "Em rất sáng tạo trong các sản phẩm thực hành, bài làm luôn có chất lượng cao và trình bày khoa học.",
      "Em có đam mê với tin học, chủ động tìm hiểu các kiến thức mới ngoài chương trình học.",
      "Em hoàn thành xuất sắc mọi nhiệm vụ học tập, thao tác nhanh, chính xác và thường xuyên giúp đỡ các bạn khác trong lớp.",
      "Hiểu bài, vận dụng tốt các kiến thức đã học vào cuộc sống.",
      "Chủ động nắm bắt và ghi nhớ kiến thức tốt.",
      "Tích cực, chủ động tiếp thu bài học.",
      "Biết thu thập thông tin từ tình huống.",
      "Nắm vững kiến thức đã học và biết liên hệ trả lời câu hỏi.",
      "Chăm học, hoàn thành tốt nội dung các bài đã học.",
      "Hoàn thành tốt kiến thức, kĩ năng của môn học.",
      "Vận dụng tốt kiến thức vào bài thực hành, chăm chỉ, tự giác, tích cực trong học tập.",
      "Hoàn thành tốt nội dung kiến thức môn học, vận dụng được để làm bài thực hành, chăm chỉ, chủ động trong học tập.",
      "Nắm vững kiến thức môn học, vận dụng tốt vào bài thực hành, chăm chỉ, tích cực trong học tập."
    ],
    'B': [
      "Em có kỹ năng sử dụng máy tính khá tốt, thực hiện được các yêu cầu cơ bản của bài học.",
      "Em có cố gắng trong các giờ thực hành. Cần rèn luyện thêm tính cẩn thận để tránh các lỗi sai không đáng có.",
      "Kết quả học tập môn này đạt loại tốt. Em cần luyện tập thường xuyên hơn để các thao tác được nhanh và chính xác hơn.",
      "Em hiểu bài, nhưng cần chủ động hơn trong việc khám phá các tính năng của phần mềm.",
      "Học khá, biết vận dụng bài học vào thực tiễn.",
      "Nắm được kiến thức, kỹ năng cơ bản của môn học.",
      "Hoàn thành các yêu cầu nội dung chương trình.",
      "Hoàn thành nội dung kiến thức môn học."
    ],
    'C': [
      "Các thao tác trên máy tính của em còn chậm và lúng túng. Em cần dành thêm thời gian để luyện tập.",
      "Em còn hay quên các bước thực hiện. Cần ghi chép bài cẩn thận và xem lại trước khi thực hành.",
      "Kết quả học tập ở mức đạt. Em đã cố gắng nhưng cần nỗ lực nhiều hơn.",
      "Em cần tập trung hơn trong giờ học và mạnh dạn hỏi khi chưa hiểu bài.",
      "Nắm được kiến thức kĩ năng của môn học nhưng cần tích cực hơn.",
      "Cần vận dụng kiến thức đã học vào thực tiễn nhiều hơn.",
      "Cần tích cực chủ động trong học tập hơn.",
      "Hoàn thành được các yêu cầu của bộ môn, chủ động hơn trong học tập, tăng cường rèn luyện kỹ năng thực hành.",
      "Tiếp thu được các kiến thức cơ bản của môn học, có ý thức tự giác, tương đối chủ động trong học tập.",
      "Nắm được kiến thức cơ bản môn học.",
      "Vận dụng được kiến thức cơ bản vào bài thực hành.",
      "Hoàn thành nội dung kiến thức môn học."
    ],
    'D': [
      "Em gần như không có kỹ năng sử dụng máy tính. Em rất sợ và ngại thực hành.",
      "Kết quả môn học rất yếu. Em không nhớ được kiến thức và không thực hiện được các yêu cầu đơn giản.",
      "Gia đình cần tạo điều kiện cho em được tiếp xúc và làm quen với máy tính tại nhà.",
      "Em cần sự hướng dẫn tận tình, cầm tay chỉ việc để có thể theo được môn học này."
    ]
  },
  'Công nghệ': {
    'A': [
      "Em rất khéo léo, tỉ mỉ và có óc sáng tạo trong các giờ học Công nghệ. Sản phẩm của em luôn hoàn thiện, chắc chắn và có tính thẩm mỹ cao.",
      "Em có khả năng vận dụng kiến thức đã học vào thực hành rất tốt. Em luôn chủ động tìm tòi, cải tiến để sản phẩm của mình tốt hơn.",
      "Em nắm vững quy trình kĩ thuật, các thao tác thực hành rất thành thạo và an toàn. Em còn biết giúp đỡ các bạn khác hoàn thành sản phẩm.",
      "Sản phẩm của em cho thấy sự đầu tư công phu và tư duy thiết kế tốt. Em có tiềm năng lớn với các môn học đòi hỏi sự khéo léo."
    ],
    'B': [
      "Em có cố gắng và hoàn thành sản phẩm theo đúng yêu cầu. Cần rèn luyện thêm sự cẩn thận để sản phẩm được đẹp và chắc chắn hơn.",
      "Em thực hiện được các thao tác cơ bản, tuy nhiên cần chú ý hơn đến quy trình an toàn lao động.",
      "Sản phẩm của em đạt yêu cầu, có sự tiến bộ. Giáo viên khuyến khích em mạnh dạn hơn trong việc đưa ra ý tưởng sáng tạo của riêng mình.",
      "Em có thái độ học tập tích cực, tuy nhiên kĩ năng thực hành cần được rèn luyện thêm để trở nên thành thạo hơn."
    ],
    'C': [
      "Em đã hoàn thành sản phẩm nhưng còn khá lúng túng trong các thao tác. Sản phẩm chưa được chắc chắn và còn thiếu thẩm mỹ.",
      "Em cần tập trung hơn để nắm vững các bước trong quy trình kĩ thuật. Cần mạnh dạn hỏi thầy cô khi chưa hiểu.",
      "Kết quả ở mức đạt. Em cần rèn luyện thêm tính kiên nhẫn và sự tỉ mỉ để hoàn thành sản phẩm tốt hơn.",
      "Em đã có cố gắng nhưng cần chuẩn bị đồ dùng học tập đầy đủ hơn để không ảnh hưởng đến quá trình thực hành."
    ],
    'D': [
      "Em chưa hoàn thành sản phẩm theo yêu cầu. Em rất ngại thực hành và chưa có ý thức giữ gìn an toàn lao động.",
      "Kĩ năng thực hành của em rất yếu. Em không nắm được quy trình và thường làm hỏng dụng cụ.",
      "Thái độ học tập chưa nghiêm túc, em thường không chú ý và không chuẩn bị đồ dùng. Gia đình cần phối hợp nhắc nhở.",
      "Em gặp rất nhiều khó khăn trong môn học này. Cần có sự hướng dẫn, kèm cặp sát sao hơn từ giáo viên."
    ]
  },
  'Giáo dục thể chất': {
    'A': [
      "Em có tố chất thể thao tốt, nhanh nhẹn, khéo léo và luôn hoàn thành xuất sắc các bài tập thể chất.",
      "Em rất tích cực, nhiệt tình trong các giờ học, luôn là người dẫn đầu và cổ vũ các bạn.",
      "Em có ý thức kỷ luật tốt, thực hiện đúng động tác và tuân thủ các quy định an toàn trong tập luyện.",
      "Em là một tài năng thể thao của lớp, có tiềm năng phát triển ở nhiều môn."
    ],
    'B': [
      "Em có sức khỏe tốt, thực hiện được các yêu cầu cơ bản của môn học. Cần cố gắng hơn ở các động tác khó.",
      "Em có tinh thần tập thể, tích cực tham gia các trò chơi vận động. Cần chú ý hơn đến kỹ thuật động tác.",
      "Kết quả môn học đạt loại tốt. Em đã có nhiều tiến bộ so với đầu năm học.",
      "Em nhanh nhẹn nhưng cần rèn luyện thêm sức bền và sự dẻo dai."
    ],
    'C': [
      "Thể lực của em còn yếu, chưa đáp ứng được yêu cầu của một số bài tập. Cần ăn uống đủ chất và rèn luyện thêm.",
      "Em còn rụt rè, chưa mạnh dạn trong các hoạt động tập thể. Cần hòa đồng hơn với các bạn.",
      "Em đã có cố gắng nhưng kết quả chưa cao. Các động tác thực hiện còn chưa đúng kỹ thuật.",
      "Kết quả học tập ở mức đạt. Em cần tích cực và tự giác hơn trong giờ học."
    ],
    'D': [
      "Em rất yếu về thể chất, thường xuyên không hoàn thành được bài tập. Sức khỏe là một trở ngại lớn.",
      "Em không có hứng thú với các hoạt động thể chất, thường tìm cách trốn tránh. Cần thay đổi thái độ.",
      "Gia đình cần quan tâm hơn đến chế độ dinh dưỡng và khuyến khích em vận động.",
      "Em cần được miễn giảm một số nội dung học tập và có chế độ rèn luyện riêng phù hợp với sức khỏe."
    ]
  },
  'Âm nhạc': {
    'A': [
      "Em có năng khiếu âm nhạc, hát đúng cao độ, tiết tấu và thể hiện được cảm xúc của bài hát.",
      "Em có khả năng cảm thụ âm nhạc tốt, luôn lắng nghe và đưa ra những nhận xét tinh tế.",
      "Em rất tự tin, mạnh dạn biểu diễn trước lớp và tham gia tích cực các hoạt động văn nghệ.",
      "Em là một giọng ca đầy triển vọng của lớp. Em luôn mang lại không khí vui tươi cho giờ học."
    ],
    'B': [
      "Em hát tương đối đúng nhạc, đúng lời. Cần rèn luyện thêm để giọng hát được truyền cảm hơn.",
      "Em có cố gắng trong học tập, thuộc bài hát nhanh. Cần mạnh dạn hơn khi biểu diễn cá nhân.",
      "Kết quả môn học đạt loại tốt. Em có tai nghe nhạc tốt nhưng cần tập trung hơn vào phần lý thuyết.",
      "Em yêu thích âm nhạc, tích cực tham gia các hoạt động. Cần chú ý giữ nhịp tốt hơn."
    ],
    'C': [
      "Em hát còn nhỏ, chưa rõ lời và hay sai nhịp. Cần luyện tập và tự tin hơn.",
      "Em chưa thực sự tập trung trong giờ học, còn hay nói chuyện riêng. Cần nghiêm túc hơn.",
      "Kiến thức nhạc lý của em còn yếu. Em cần ôn tập lại các ký hiệu âm nhạc đã học.",
      "Kết quả ở mức đạt. Em đã có cố gắng nhưng cần nỗ lực nhiều hơn để tiến bộ."
    ],
    'D': [
      "Em gần như không có khả năng ca hát, hát sai nhạc và sai lời. Em không có hứng thú với môn học.",
      "Em không thuộc bài và không tham gia vào các hoạt động học tập. Thái độ học tập cần thay đổi.",
      "Gia đình nên khuyến khích em nghe nhạc nhiều hơn để cải thiện khả năng cảm thụ.",
      "Em gặp nhiều khó khăn trong môn học. Cần có sự động viên, khích lệ từ thầy cô và bạn bè."
    ]
  },
  'Mĩ thuật': {
    'A': [
      "Em có năng khiếu mĩ thuật, bài vẽ luôn có bố cục cân đối, màu sắc hài hòa và ý tưởng sáng tạo.",
      "Em có óc quan sát tinh tế, khả năng cảm nhận cái đẹp và thể hiện được suy nghĩ, cảm xúc của mình qua tranh vẽ.",
      "Em rất khéo tay, cẩn thận và tỉ mỉ trong từng nét vẽ. Sản phẩm của em luôn được đánh giá cao.",
      "Em là một họa sĩ nhí tài năng của lớp. Em có một tương lai hứa hẹn nếu tiếp tục theo đuổi đam mê."
    ],
    'B': [
      "Em vẽ khá tốt, biết cách sắp xếp bố cục và phối màu. Cần mạnh dạn hơn trong việc thể hiện ý tưởng riêng.",
      "Em có cố gắng hoàn thành sản phẩm, bài vẽ tương đối sạch sẽ, rõ ràng. Cần rèn luyện thêm kĩ năng vẽ chi tiết.",
      "Kết quả môn học đạt loại tốt. Em có tiến bộ, trí tưởng tượng phong phú hơn.",
      "Em yêu thích môn học, tích cực hoạt động. Cần quan sát mẫu vật kĩ hơn để vẽ giống hơn."
    ],
    'C': [
      "Bài vẽ của em còn đơn điệu, bố cục chưa hợp lý. Em cần quan sát và học hỏi thêm từ bài vẽ của bạn.",
      "Kĩ năng tô màu của em còn yếu, màu sắc chưa đều và hay bị lem ra ngoài. Cần rèn tính cẩn thận.",
      "Em chưa thực sự tự tin vào khả năng của mình. Cần được động viên, khuyến khích nhiều hơn.",
      "Kết quả ở mức đạt. Em đã hoàn thành sản phẩm nhưng chất lượng chưa cao. Cần cố gắng hơn."
    ],
    'D': [
      "Em không có khả năng vẽ, sản phẩm thường làm qua loa, không hoàn chỉnh. Em không có hứng thú với môn học.",
      "Em không chuẩn bị đủ đồ dùng học tập, không tập trung trong giờ học. Thái độ học tập cần chấn chỉnh.",
      "Gia đình nên tạo điều kiện cho em được tiếp xúc với các hoạt động nghệ thuật.",
      "Em gặp rất nhiều khó khăn trong môn học. Cần có sự hướng dẫn, gợi mở nhiều hơn từ giáo viên."
    ]
  },
  'Hoạt động trải nghiệm': {
    'A': [
      "Em luôn tích cực, chủ động và sáng tạo trong mọi hoạt động. Em là người có khả năng kết nối và dẫn dắt nhóm.",
      "Em có kỹ năng sống tốt, biết cách giải quyết vấn đề và hợp tác hiệu quả với bạn bè.",
      "Em tham gia nhiệt tình các hoạt động của trường, lớp và có nhiều đóng góp ý nghĩa.",
      "Em là một học sinh năng động, tự tin và có trách nhiệm. Em luôn hoàn thành xuất sắc các nhiệm vụ được giao."
    ],
    'B': [
      "Em có tham gia vào các hoạt động, tuy nhiên cần chủ động và mạnh dạn hơn trong việc nêu ý kiến.",
      "Em hòa đồng với bạn bè, biết cách làm việc nhóm. Cần phát huy hơn nữa vai trò của mình trong tập thể.",
      "Em có ý thức tốt, hoàn thành các nhiệm vụ được phân công. Cần rèn luyện thêm kỹ năng giao tiếp.",
      "Em đã có nhiều tiến bộ, trở nên tự tin và năng động hơn so với trước."
    ],
    'C': [
      "Em còn khá rụt rè, e ngại khi tham gia các hoạt động tập thể. Cần cởi mở và hòa đồng hơn.",
      "Em chưa thực sự tích cực, đôi khi còn ỷ lại vào các bạn trong nhóm. Cần nâng cao ý thức trách nhiệm.",
      "Em đã có cố gắng tham gia nhưng kết quả chưa rõ rệt. Cần được khuyến khích, tạo cơ hội nhiều hơn.",
      "Em cần mạnh dạn thể hiện bản thân và đóng góp vào thành công chung của nhóm."
    ],
    'D': [
      "Em gần như không tham gia vào các hoạt động, có thái độ thờ ơ, tách biệt với tập thể.",
      "Em thiếu kỹ năng hợp tác, thường gây mâu thuẫn với bạn bè. Cần rèn luyện lại cách ứng xử.",
      "Gia đình cần khuyến khích em tham gia các hoạt động ngoại khóa để tăng cường sự tự tin và kỹ năng xã hội.",
      "Em cần sự quan tâm đặc biệt để có thể hòa nhập và phát triển cùng các bạn."
    ]
  }
};
