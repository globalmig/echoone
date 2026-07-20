export interface Product {
    id: string;
    name: string;
    category: string;
    spec: string | null;
    img: string;
}

export const PRODUCT_DATA: Product[] = [
    // 조절기
    { id: "controller-01", name: "병원/실버(B)", category: "controller", spec: null, img: "/images/products/controller1.png" },
    { id: "controller-02", name: "2인(A)", category: "controller", spec: null, img: "/images/products/controller2.png" },
    { id: "controller-03", name: "2인(A-2)", category: "controller", spec: null, img: "/images/products/controller3.png" },
    { id: "controller-04", name: "복부/허리벨트", category: "controller", spec: null, img: "/images/products/controller4.png" },

    // 건강 제품
    { id: "health-01", name: "발건강 지압판", category: "health", spec: "50x1850", img: "/images/products/acupressurePlate.png" },
    { id: "health-02", name: "경추베개", category: "health", spec: "50x1850", img: "/images/products/pillow.png" },
    { id: "health-03", name: "휴대용 배터리 온열벨트", category: "health", spec: "50x1850", img: "/images/products/batteryBelt.png" },

    // 전신 온열 케어
    { id: "heating-01", name: "전신복합파동기", category: "heating", spec: null, img: "/images/products/heating_dream.png" },
    { id: "heating-02", name: "온돌방 실버", category: "heating", spec: "750x1850", img: "/images/products/heating_onDoalS.png" },
    { id: "heating-03", name: "온돌방 병원", category: "heating", spec: "900x1950", img: "/images/products/heating_onDoalB.png" },
    { id: "heating-04", name: "라온블랙다이아", category: "heating", spec: "1500x2000x50T | 1000x2000x50T", img: "/images/products/heating_black.png" },
    { id: "heating-05", name: "라온드림(B)", category: "heating", spec: "1500x2000x50T | 1000x2000x50T", img: "/images/products/heating_dreamB.png" },
    { id: "heating-06", name: "라온드림(B)", category: "heating", spec: "1500x2000x80T | 1000x2000x80T", img: "/images/products/heating_dream.png" },

    // 부분 집중 케어
    { id: "intensive-01", name: "삼초", category: "intensive", spec: "550x950", img: "/images/products/samcho.png" },
    { id: "intensive-02", name: "배덮개", category: "intensive", spec: "460x770", img: "/images/products/intensive1.png" },
    { id: "intensive-03", name: "복부아궁이", category: "intensive", spec: "300x570", img: "/images/products/intensive2.png" },
    { id: "intensive-04", name: "허리조인케어", category: "intensive", spec: "750x1850", img: "/images/products/waistCare1.png" },
    { id: "intensive-05", name: "경혈", category: "intensive", spec: "750x1850", img: "/images/products/waistCare4.png" },
    { id: "intensive-06", name: "기허리", category: "intensive", spec: "750x1850", img: "/images/products/waistCare3.png" },
    { id: "intensive-07", name: "온열허리", category: "intensive", spec: "750x1850", img: "/images/products/waistCare2.png" },

    // 생활 밀착형 케어
    { id: "lifestyle-01", name: "소파형 라온드림", category: "lifestyle", spec: "1800x700x650", img: "/images/products/sofa.png" },
    { id: "lifestyle-02", name: "셀파워 충전소", category: "lifestyle", spec: null, img: "/images/products/lifestyle2.png" },
];
