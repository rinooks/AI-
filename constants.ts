import { DiagnosisStep, QuizItem, LawLearningItem } from './types';

export const DIAGNOSIS_STEPS: DiagnosisStep[] = [
    {
        id: 1,
        question: "AI를 주로 어떻게 활용하시나요?",
        subtext: "가장 주된 활동 하나를 선택해주세요.",
        options: [
            { value: "creation", label: "콘텐츠 생성 및 공유 (유튜브, 블로그, SNS 등)" },
            { value: "business", label: "AI 기반 제품/서비스 제공 (사업자)" },
            { value: "development", label: "AI 모델/시스템 직접 개발 (개발사)" },
            { value: "personal", label: "단순 업무 보조/학습 (공유 안함)" },
        ]
    },
    {
        id: 2,
        question: "해당 활동으로 수익을 창출하나요?",
        subtext: "광고 수익, 유료 구독, 판매 대금 등 금전적 이득 포함",
        options: [
            { value: "yes", label: "네, 수익이 발생하거나 사업 목적입니다." },
            { value: "no", label: "아니요, 비영리/취미 용도입니다." },
        ]
    },
    {
        id: 3,
        question: "만들어진 결과물은 공개되나요?",
        subtext: "불특정 다수가 볼 수 있는 온라인 공간 포함",
        options: [
            { value: "public", label: "네, 외부에 공개하거나 배포합니다." },
            { value: "private", label: "아니요, 내부에서만 확인합니다." },
        ]
    },
    {
        id: 4,
        question: "다음 '고영향' 분야에 해당하나요?",
        subtext: "채용, 인사평가, 대출심사, 의료/생명, 생체인식, 수사 등",
        options: [
            { value: "high_impact", label: "네, 사람의 권리/안전에 영향을 줍니다." },
            { value: "general", label: "아니요, 해당하지 않습니다." },
        ]
    }
];

export const QUIZ_LIST: QuizItem[] = [
    {
        id: 1,
        category: "제31조 표시의무",
        question: "유튜브 쇼츠 영상을 AI로 만들었습니다. 법적으로 올바른 표시 방법은?",
        options: [
            { id: 'A', text: "설명란(더보기) 맨 끝에 작게 적는다." },
            { id: 'B', text: "영상 내 자막/워터마크로 식별 가능하게 넣는다." },
            { id: 'C', text: "댓글창에 고정 댓글로 남긴다." }
        ],
        answer: 'B',
        explanation: "이용자가 콘텐츠를 소비하는 즉시 알 수 있도록, 영상 화면 내에 자막이나 워터마크 형태로 표시해야 합니다."
    },
    {
        id: 2,
        category: "제2조 고영향 AI",
        question: "다음 중 '고영향 AI'로 지정될 가능성이 가장 낮은 것은?",
        options: [
            { id: 'A', text: "입사 지원자의 자소서를 분석해 합격을 결정하는 AI" },
            { id: 'B', text: "넷플릭스에서 내 취향에 맞는 영화를 추천하는 AI" },
            { id: 'C', text: "은행 대출 심사에서 신용등급을 평가하는 AI" }
        ],
        answer: 'B',
        explanation: "영화 추천은 개인의 권리나 안전에 중대한 영향을 미치지 않으므로 일반 AI로 분류됩니다. 반면 채용과 대출은 사람의 기회와 권리에 직접적 영향을 줍니다."
    },
    {
        id: 3,
        category: "제34조 사업자 의무",
        question: "고영향 AI 사업자가 반드시 지켜야 할 핵심 의무는?",
        options: [
            { id: 'A', text: "모든 코드를 오픈소스로 공개해야 한다." },
            { id: 'B', text: "사람에 의한 감독 및 위험 관리 절차를 마련해야 한다." },
            { id: 'C', text: "AI 사용료를 무료로 제공해야 한다." }
        ],
        answer: 'B',
        explanation: "고영향 AI는 위험성이 있으므로, 오류 발생 시 사람이 개입할 수 있는 감독 체계와 위험 관리 절차(문서화)가 필수입니다."
    }
];

export const LAW_LEARNING_DATA: LawLearningItem[] = [
    {
        id: "law-1",
        icon: "calendar-clock",
        title: "언제, 왜 시행되나요?",
        summary: "2026년 1월 22일 시행 / 산업 진흥 + 안전 신뢰",
        content: `
            <p class="mb-2"><strong>📅 시행일:</strong> 2026년 1월 22일</p>
            <p class="mb-2"><strong>🎯 목적:</strong></p>
            <ul class="list-disc list-inside text-gray-300 space-y-1">
                <li>AI 산업을 체계적으로 육성하여 국가 경쟁력 확보</li>
                <li>AI로 인한 위험(딥페이크, 차별 등)으로부터 국민 안전 보호</li>
            </ul>
            <p class="mt-2 text-xs text-blue-300 bg-blue-500/10 p-2 rounded">💡 세계 최초 수준의 포괄적인 AI 기본법입니다.</p>
        `
    },
    {
        id: "law-2",
        icon: "users",
        title: "누가 지켜야 하나요?",
        summary: "사업자, 제작자, 일반 이용자 모두 해당",
        content: `
            <p class="mb-2">법은 역할을 크게 3가지로 구분합니다.</p>
            <ul class="space-y-2 text-gray-300">
                <li class="flex gap-2">
                    <span class="bg-purple-500/20 text-purple-300 text-xs px-1.5 py-0.5 rounded font-bold h-fit whitespace-nowrap">사업자</span>
                    <span>AI 기술/서비스를 개발하거나 영리 목적으로 제공하는 자</span>
                </li>
                <li class="flex gap-2">
                    <span class="bg-blue-500/20 text-blue-300 text-xs px-1.5 py-0.5 rounded font-bold h-fit whitespace-nowrap">제작자</span>
                    <span>AI를 이용해 영상, 이미지 등 콘텐츠를 만드는 자</span>
                </li>
                <li class="flex gap-2">
                    <span class="bg-gray-500/20 text-gray-300 text-xs px-1.5 py-0.5 rounded font-bold h-fit whitespace-nowrap">이용자</span>
                    <span>단순히 AI 서비스를 사용하는 개인</span>
                </li>
            </ul>
        `
    },
    {
        id: "law-3",
        icon: "alert-triangle",
        title: "고영향 AI가 무엇인가요?",
        summary: "생명, 안전, 권리에 중대한 영향을 주는 AI",
        content: `
            <p class="mb-2">다음 분야에서 사용되는 AI는 <strong>'고영향 AI'</strong>로 지정되어 특별 관리를 받습니다.</p>
            <div class="grid grid-cols-2 gap-2 text-xs text-gray-300 mb-2">
                <div class="bg-white/5 p-2 rounded">🏥 의료기기/생명</div>
                <div class="bg-white/5 p-2 rounded">⚡ 에너지 안전</div>
                <div class="bg-white/5 p-2 rounded">👔 채용/면접</div>
                <div class="bg-white/5 p-2 rounded">💰 대출/신용평가</div>
                <div class="bg-white/5 p-2 rounded">👁️ 생체인식</div>
            </div>
            <p class="text-xs text-red-300 bg-red-500/10 p-2 rounded">⚠️ 고영향 AI 사업자는 '위험 관리', '사람의 감독', '설명 의무'를 반드시 준수해야 합니다.</p>
        `
    },
    {
        id: "law-4",
        icon: "stamp",
        title: "무엇을 표시해야 하나요?",
        summary: "생성형 AI로 만들었다는 사실을 '식별 가능하게'",
        content: `
            <p class="mb-2"><strong>제31조 (생성형 AI 표시 의무)</strong></p>
            <p class="text-gray-300 mb-2">텍스트, 이미지, 영상, 음성 등을 생성형 AI로 만들었을 경우, 소비자가 이를 알 수 있도록 표시해야 합니다.</p>
            <div class="bg-white/5 p-3 rounded text-sm space-y-1">
                <p>✅ <strong>영상:</strong> 자막 또는 워터마크</p>
                <p>✅ <strong>이미지:</strong> 육안 식별 표지 또는 메타데이터</p>
                <p>✅ <strong>텍스트:</strong> "AI가 작성함" 문구 기재</p>
            </div>
        `
    }
];