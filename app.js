// เมื่อโหลดหน้าเว็บ
document.addEventListener('DOMContentLoaded', () => {
    populateApplicantUI();
    populateAdminUI();
    // เริ่มต้นในมุมมองผู้สมัคร
    switchRole('applicant');
});

/**
 * ระบบควบคุมสลับบทบาท (Role Switcher)
 */
function switchRole(role) {
    const navApplicant = document.getElementById('nav-applicant');
    const navAdmin = document.getElementById('nav-admin');
    
    // อัปเดตข้อมูล Header
    const avatar = document.getElementById('header-avatar');
    const name = document.getElementById('header-name');
    const roleDesc = document.getElementById('header-role-desc');

    if (role === 'admin') {
        navApplicant.classList.add('hidden');
        navAdmin.classList.remove('hidden');
        
        avatar.innerText = 'AD';
        avatar.classList.replace('bg-primary', 'bg-gray-800');
        name.innerText = 'Admin เจ้าหน้าที่';
        roleDesc.innerText = 'ผู้ตรวจสอบ (Reviewer)';
        roleDesc.classList.replace('text-primary', 'text-gray-500');

        // เปลี่ยนหน้าไปที่ Admin Dashboard
        navigate('admin-dashboard', document.querySelectorAll('#nav-admin .nav-item')[0]);
    } else {
        navAdmin.classList.add('hidden');
        navApplicant.classList.remove('hidden');
        
        avatar.innerText = 'SJ';
        avatar.classList.replace('bg-gray-800', 'bg-primary');
        name.innerText = applicantData.name;
        roleDesc.innerText = 'ผู้สมัคร (Applicant)';
        roleDesc.classList.replace('text-gray-500', 'text-primary');

        // เปลี่ยนหน้าไปที่ Applicant Dashboard
        navigate('dashboard', document.querySelectorAll('#nav-applicant .nav-item')[0]);
    }
}

/**
 * การนำทางหน้าเพจ (Navigation Controller)
 */
function navigate(pageId, navElement) {
    document.querySelectorAll('.page-view').forEach(page => page.classList.add('hidden'));
    document.getElementById(pageId).classList.remove('hidden');

    const titles = {
        'dashboard': 'แดชบอร์ด (Dashboard)',
        'eligibility': 'ตรวจสอบคุณสมบัติ (Eligibility)',
        'documents': 'รายการเอกสาร (Documents)',
        'tracker': 'ติดตามสถานะ (Tracker)',
        'faq': 'ช่วยเหลือ (FAQ AI)',
        'notifications': 'แจ้งเตือน (Notifications)',
        'admin-dashboard': 'ศูนย์จัดการคำขอ (Admin Dashboard)',
        'admin-review': 'ตรวจสอบเอกสาร (Review Documents)'
    };
    document.getElementById('page-title').innerText = titles[pageId] || '';

    document.querySelectorAll('.nav-item').forEach(nav => {
        nav.classList.remove('active', 'bg-secondary', 'text-primary', 'border-r-4', 'border-primary');
        nav.classList.add('text-gray-600');
    });
    
    if(navElement) {
        navElement.classList.add('active', 'bg-secondary', 'text-primary', 'border-r-4', 'border-primary');
        navElement.classList.remove('text-gray-600');
    }

    if(window.innerWidth < 768) toggleSidebar();
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('mobile-overlay');
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('active');
}

/**
 * สร้าง UI สำหรับฝั่งผู้สมัคร (Applicant)
 */
function populateApplicantUI() {
    // Dashboard
    document.getElementById('dash-id').innerText = applicantData.id;
    document.getElementById('dash-name').innerText = applicantData.name;
    document.getElementById('dash-nat').innerText = applicantData.nationality;
    document.getElementById('dash-pass').innerText = applicantData.passport;
    document.getElementById('dash-visa-type').innerText = applicantData.visaType;
    document.getElementById('dash-status').innerText = applicantData.status;
    document.getElementById('dash-date').innerText = applicantData.expectedDate;
    
    setTimeout(() => {
        document.getElementById('dash-progress-bar').style.width = applicantData.progress + '%';
        document.getElementById('dash-progress-text').innerText = applicantData.progress + '%';
    }, 300);

    // Mini Timeline
    const dashTimeline = document.getElementById('dash-timeline-container');
    let timelineHTML = '';
    applicantData.timeline.forEach((step, index) => {
        if(index <= currentTimelineStepIndex + 1) {
            let statusClass = index < currentTimelineStepIndex ? 'bg-success' : (index === currentTimelineStepIndex ? 'bg-warning animate-pulse' : 'bg-gray-300');
            let icon = index < currentTimelineStepIndex ? 'check' : (index === currentTimelineStepIndex ? 'more_horiz' : 'schedule');
            timelineHTML += `
                <div class="relative pl-8">
                    <div class="absolute -left-[22px] top-0 h-6 w-6 rounded-full border-4 border-white ${statusClass} flex items-center justify-center text-white shadow-sm">
                        <span class="material-icons" style="font-size: 12px;">${icon}</span>
                    </div>
                    <p class="text-sm ${index <= currentTimelineStepIndex ? 'font-semibold text-gray-800' : 'text-gray-500'}">${step}</p>
                </div>`;
        }
    });
    dashTimeline.innerHTML = timelineHTML;

    // Mini Notifications
    const dashNotif = document.getElementById('dash-notifications-container');
    let notifHTML = '';
    applicantData.notifications.slice(0, 2).forEach(notif => {
        let colorClass = notif.type === 'danger' ? 'text-danger bg-red-50' : (notif.type === 'success' ? 'text-success bg-green-50' : 'text-primary bg-blue-50');
        let icon = notif.type === 'danger' ? 'error_outline' : (notif.type === 'success' ? 'check_circle' : 'info');
        notifHTML += `
            <div class="flex items-start gap-3 p-3 rounded-lg border border-gray-50 hover:bg-gray-50 transition">
                <div class="p-2 rounded-full ${colorClass}"><span class="material-icons text-sm">${icon}</span></div>
                <div><p class="text-sm font-medium text-gray-800">${notif.title}</p><p class="text-xs text-gray-500">${notif.date}</p></div>
            </div>`;
    });
    dashNotif.innerHTML = notifHTML;

    // Documents
    const docList = document.getElementById('document-list');
    let docHTML = '', completed = 0;
    applicantData.documents.forEach(doc => {
        let badgeClass = doc.status === 'สมบูรณ์' ? 'bg-green-100 text-green-800' : (doc.status === 'รอตรวจสอบ' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800');
        let iconClass = doc.status === 'สมบูรณ์' ? 'text-success' : (doc.status === 'รอตรวจสอบ' ? 'text-warning' : 'text-danger');
        let iconName = doc.status === 'สมบูรณ์' ? 'check_circle' : (doc.status === 'รอตรวจสอบ' ? 'hourglass_empty' : 'error');
        if (doc.status === 'สมบูรณ์') completed++;

        docHTML += `
            <li class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 transition">
                <div class="flex items-center gap-3"><span class="material-icons ${iconClass}">${iconName}</span><span class="font-medium text-gray-800">${doc.name}</span></div>
                <div class="flex items-center gap-4"><span class="px-3 py-1 rounded-full text-xs font-semibold ${badgeClass}">${doc.status}</span>
                <button class="text-gray-400 hover:text-primary transition" title="อัปโหลด"><span class="material-icons-outlined">cloud_upload</span></button></div>
            </li>`;
    });
    docList.innerHTML = docHTML;
    setTimeout(() => {
        let percent = Math.round((completed / applicantData.documents.length) * 100);
        document.getElementById('doc-progress-bar').style.width = percent + '%';
        document.getElementById('doc-progress-text').innerText = percent + '%';
    }, 300);

    // Tracker
    const fullTimeline = document.getElementById('full-timeline-container');
    let tHtml = '';
    applicantData.timeline.forEach((step, index) => {
        let isPast = index < currentTimelineStepIndex, isCurrent = index === currentTimelineStepIndex;
        let bgClass = isPast ? 'bg-success' : (isCurrent ? 'bg-warning' : 'bg-gray-300');
        let icon = isPast ? 'done' : (isCurrent ? 'sync' : 'schedule');
        let textColor = isPast ? 'text-gray-800' : (isCurrent ? 'text-primary font-bold' : 'text-gray-500');
        let desc = isPast ? 'ดำเนินการเสร็จสิ้น' : (isCurrent ? 'อยู่ระหว่างดำเนินการ' : 'รอการดำเนินการ');
        
        tHtml += `
            <div class="relative mb-10 last:mb-0">
                <div class="absolute -left-[22px] top-1 h-10 w-10 rounded-full border-4 border-white ${bgClass} flex items-center justify-center text-white shadow-md z-10 ${isCurrent ? 'animate-pulse' : ''}">
                    <span class="material-icons text-sm">${icon}</span>
                </div>
                <div class="pl-8 pt-1">
                    <h3 class="text-lg ${textColor}">${step}</h3>
                    <p class="text-sm text-gray-500 mt-1">${desc}</p>
                </div>
            </div>`;
    });
    tHtml += `<div class="absolute left-[-2px] top-0 w-1 bg-success" style="height: ${(currentTimelineStepIndex / (applicantData.timeline.length - 1)) * 100}%; z-index: 0;"></div>`;
    fullTimeline.innerHTML = tHtml;

    // Notifications Page
    const notifContainer = document.getElementById('full-notifications-container');
    let nfHtml = '';
    applicantData.notifications.forEach(notif => {
        let icon = notif.type === 'danger' ? 'warning' : (notif.type === 'success' ? 'check_circle' : 'info');
        let colorClass = notif.type === 'danger' ? 'text-danger' : (notif.type === 'success' ? 'text-success' : 'text-primary');
        nfHtml += `
            <div class="flex items-start gap-4 p-4 rounded-xl border bg-white hover:shadow-md transition">
                <div class="p-3 rounded-full ${colorClass} bg-gray-50 shadow-sm mt-1"><span class="material-icons">${icon}</span></div>
                <div class="flex-1">
                    <div class="flex justify-between items-start">
                        <h4 class="font-semibold text-gray-800 text-base">${notif.title}</h4>
                        <span class="text-xs text-gray-500 font-medium whitespace-nowrap">${notif.date}</span>
                    </div>
                    <p class="text-sm text-gray-600 mt-1">โปรดตรวจสอบรายละเอียดเพิ่มเติมในระบบ</p>
                </div>
            </div>`;
    });
    notifContainer.innerHTML = nfHtml;
}

/**
 * สร้าง UI สำหรับฝั่งเจ้าหน้าที่ (Admin)
 */
function populateAdminUI() {
    const tableBody = document.getElementById('admin-table-body');
    let trHtml = '';
    adminDataList.forEach(user => {
        trHtml += `
            <tr class="hover:bg-gray-50 transition">
                <td class="p-4 font-medium text-gray-800">${user.id}</td>
                <td class="p-4">${user.name}</td>
                <td class="p-4 text-gray-500">${user.nat}</td>
                <td class="p-4 text-gray-500">${user.type}</td>
                <td class="p-4">
                    <span class="px-2 py-1 rounded-md text-xs font-semibold ${user.statusColor}">${user.status}</span>
                </td>
                <td class="p-4 text-center">
                    <button onclick="navigate('admin-review')" class="text-primary hover:bg-blue-50 p-2 rounded-lg transition" title="ตรวจสอบเอกสาร">
                        <span class="material-icons-outlined text-sm">visibility</span>
                    </button>
                </td>
            </tr>
        `;
    });
    tableBody.innerHTML = trHtml;
}

/**
 * Mock Logic สำหรับฟอร์มและแชท
 */
function checkEligibility(e) {
    e.preventDefault();
    const resultBox = document.getElementById('eligibility-result');
    resultBox.classList.remove('hidden', 'page-transition');
    void resultBox.offsetWidth;
    resultBox.classList.add('page-transition');
    setTimeout(() => resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

function sendQuestion(questionText) {
    const chatBox = document.getElementById('chat-box');
    chatBox.innerHTML += `
        <div class="flex items-start gap-3 w-5/6 ml-auto justify-end">
            <div class="bg-primary p-3 rounded-2xl rounded-tr-none shadow-sm text-white">${questionText}</div>
            <div class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-xs flex-shrink-0">SJ</div>
        </div>`;
    chatBox.scrollTop = chatBox.scrollHeight;

    const typingId = 'typing-' + Date.now();
    chatBox.innerHTML += `
        <div id="${typingId}" class="flex items-start gap-3 w-5/6">
            <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0"><span class="material-icons text-sm">smart_toy</span></div>
            <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-gray-500 flex items-center gap-1">...</div>
        </div>`;
    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {
        document.getElementById(typingId).remove();
        let ans = questionText.includes("เอกสาร") ? "เอกสารที่จำเป็นได้แก่ พาสปอร์ต, สัญญาจ้าง, และหลักฐานทางการเงินครับ ดูรายการเต็มได้ที่เมนูเอกสารเลยครับ" : "การอนุมัติใช้เวลาประมาณ 20-30 วันทำการหลังจากเอกสารครบถ้วนครับ";
        chatBox.innerHTML += `
            <div class="flex items-start gap-3 w-5/6">
                <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white flex-shrink-0"><span class="material-icons text-sm">smart_toy</span></div>
                <div class="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-gray-700">${ans}</div>
            </div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 1000);
}