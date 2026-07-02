/**
 * ข้อมูลจำลอง (Mock Data)
 */
const applicantData = {
    id: "APP001",
    name: "สมชาย ใจดี (John Doe)",
    nationality: "USA",
    passport: "P12345678",
    visaType: "พนักงานที่ทำงานจากประเทศไทย (WFT)",
    status: "กำลังตรวจสอบเอกสาร",
    progress: 65,
    expectedDate: "10 ก.ค. 2026",
    documents: [
        { name: "พาสปอร์ต", status: "สมบูรณ์" },
        { name: "สัญญาจ้างงาน", status: "รอตรวจสอบ" },
        { name: "หลักฐานทางการเงิน", status: "รอแก้ไข" },
        { name: "ประกันสุขภาพ", status: "สมบูรณ์" }
    ],
    timeline: [
        "ยื่นใบสมัครแล้ว",
        "ประเมินคุณสมบัติเบื้องต้น",
        "เจ้าหน้าที่ตรวจสอบเอกสาร",
        "พิจารณาอนุมัติขั้นสุดท้าย",
        "ออกวีซ่าเรียบร้อย"
    ],
    notifications: [
        { date: "25 มิ.ย. 2026", title: "ยืนยันการนัดหมายสัมภาษณ์", type: "success" },
        { date: "20 มิ.ย. 2026", title: "ใบสมัครอยู่ระหว่างการตรวจสอบ", type: "info" },
        { date: "18 มิ.ย. 2026", title: "กรุณาแนบหลักฐานทางการเงินเพิ่มเติม", type: "danger" }
    ]
};

// ข้อมูลจำลองสำหรับฝั่งเจ้าหน้าที่ (Admin Data)
const adminDataList = [
    { id: "APP001", name: "John Doe", nat: "USA", type: "WFT Pro", status: "รอตรวจสอบ", statusColor: "text-yellow-700 bg-yellow-100" },
    { id: "APP002", name: "Jane Smith", nat: "UK", type: "Wealthy Global", status: "อนุมัติแล้ว", statusColor: "text-green-700 bg-green-100" },
    { id: "APP003", name: "Kenji Sato", nat: "Japan", type: "Highly Skilled", status: "รอเอกสาร", statusColor: "text-red-700 bg-red-100" },
    { id: "APP004", name: "Marie Dubois", nat: "France", type: "Pensioner", status: "รอตรวจสอบ", statusColor: "text-yellow-700 bg-yellow-100" },
    { id: "APP005", name: "Li Wei", nat: "China", type: "WFT Pro", status: "รอสัมภาษณ์", statusColor: "text-blue-700 bg-blue-100" }
];

const currentTimelineStepIndex = 2; // กำลังตรวจสอบเอกสาร