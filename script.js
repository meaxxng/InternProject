// --- 1. Page Navigation ---
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
    resetAllGames();
}

function resetAllGames() {
    resetEnvGame();
    resetEnergyGame();
    resetSafetyGame();
    resetHealthGame();
}

// --- 2. Fun Fact Logic ---
const facts = [
    "การปิดไฟดวงที่ไม่ใช้ ช่วยลดการปล่อยก๊าซเรือนกระจกได้เยอะเลยนะ!",
    "ขยะอินทรีย์ เช่น เศษอาหาร สามารถเอาไปทำปุ๋ยบำรุงต้นไม้ได้",
    "การรีไซเคิลกระป๋องอลูมิเนียม 1 ใบ ช่วยประหยัดพลังงานเปิดทีวีได้ 3 ชั่วโมง!",
    "ต้นไม้ใหญ่ 1 ต้น ช่วยดูดซับก๊าซคาร์บอนไดออกไซด์ได้ถึง 9-15 กิโลกรัมต่อปี"
];

setInterval(() => {
    const fact = facts[Math.floor(Math.random() * facts.length)];
    const el = document.getElementById('fun-fact');
    if (el) el.innerText = `"${fact}"`;
}, 5000);

// --- 3. Environment Game ---
let envTimer = 30;
let envScore = 0;
let envActive = false;
let currentTrash = null;
let envIntervalId = null;

function setGameTimer(seconds) {
    selectedDuration = seconds;
    // อัปเดต UI ปุ่มให้ดูว่าเลือกอยู่ (ใช้ CSS class active)
    document.querySelectorAll('.time-btn').forEach(btn => {
        btn.classList.remove('bg-dark-green', 'text-white', 'active');
        btn.classList.add('bg-gray-200');
        if(parseInt(btn.getAttribute('onclick').match(/\d+/)[0]) === seconds) {
            btn.classList.add('bg-dark-green', 'text-white', 'active');
        }
    });
    
    // อัปเดตตัวเลขบนหน้าจอทันที
    if(document.getElementById('env-timer')) document.getElementById('env-timer').innerText = seconds;
    if(document.getElementById('safety-timer')) document.getElementById('safety-timer').innerText = seconds;
}

function startEnvGame() {
    envActive = true;
    envScore = 0;
    envTimer = selectedDuration; // ใช้ค่าที่เลือก
    // ... โค้ดส่วนที่เหลือเหมือนเดิม ...
}

// ทำแบบเดียวกันกับ startSafetyGame():
function startSafetyGame() {
    safetyActive = true;
    safetyFound = 0;
    safetyTime = selectedDuration; // ใช้ค่าที่เลือก
    // ... โค้ดส่วนที่เหลือเหมือนเดิม ...
}

const trashItems = [
    { image: 'img/1.png', type: 'organic', reason: 'เป็นขยะอินทรีย์เพราะย่อยสลายได้เอง' },
    { image: 'img/2.png', type: 'organic', reason: 'เป็นขยะอินทรีย์เพราะย่อยสลายได้เอง' },
    { image: 'img/3.png', type: 'organic', reason: 'เป็นขยะอินทรีย์เพราะย่อยสลายได้เอง' },
    { image: 'img/4.png', type: 'organic', reason: 'เป็นขยะอินทรีย์เพราะย่อยสลายได้เอง' },
    { image: 'img/5.png', type: 'organic', reason: 'เป็นขยะอินทรีย์เพราะย่อยสลายได้เอง' },
    { image: 'img/6.png', type: 'organic', reason: 'เป็นขยะอินทรีย์เพราะย่อยสลายได้เอง' },
    { image: 'img/7.png', type: 'organic', reason: 'เป็นขยะอินทรีย์เพราะย่อยสลายได้เอง' },
    { image: 'img/8.png', type: 'organic', reason: 'เป็นขยะอินทรีย์เพราะย่อยสลายได้เอง' },
    { image: 'img/9.png', type: 'organic', reason: 'เป็นขยะอินทรีย์เพราะย่อยสลายได้เอง' },
    { image: 'img/10.png', type: 'organic', reason: 'เป็นขยะอินทรีย์เพราะย่อยสลายได้เอง' },

];

function startEnvGame() {
    envActive = true;
    envScore = 0;
    envTimer = 30;
    document.getElementById('env-score').innerText = envScore;
    document.getElementById('env-timer').innerText = envTimer;
    document.getElementById('start-overlay').style.display = 'none';
    document.getElementById('active-trash').style.display = 'block';
    spawnTrash();
    if (envIntervalId) clearInterval(envIntervalId);
    envIntervalId = setInterval(() => {
        envTimer--;
        document.getElementById('env-timer').innerText = envTimer;
        if (envTimer <= 0) endEnvGame();
    }, 1000);
}

function spawnTrash() {
    if (!envActive) return;
    const rand = Math.floor(Math.random() * trashItems.length);
    currentTrash = trashItems[rand];
    const el = document.getElementById('active-trash');
    
    // ล้างเนื้อหาเก่า
    el.innerHTML = ''; 
    
    if (currentTrash.image) {
        el.innerHTML = `<img src="${currentTrash.image}" class="w-32 h-32 object-contain">`;
    } else {
        el.innerText = currentTrash.emoji;
    }
    
    el.classList.remove('fade-wrong');
    hideTooltip();
}
function dropTrash(binType) {
    if (!envActive) return;
    if (binType === currentTrash.type) {
        envScore += 10;
        document.getElementById('env-score').innerText = envScore;
        spawnTrash();
    } else {
        showTooltip(currentTrash.reason);
        const el = document.getElementById('active-trash');
        el.classList.add('fade-wrong');
        setTimeout(() => spawnTrash(), 1500);
    }
}

function showTooltip(text) {
    const tooltip = document.getElementById('game-tooltip');
    tooltip.innerText = "ผิดแล้ว! " + text;
    tooltip.style.display = 'block';
    tooltip.style.top = '40%';
    tooltip.style.left = '50%';
    tooltip.style.transform = 'translate(-50%, -50%)';
}

function hideTooltip() {
    const tooltip = document.getElementById('game-tooltip');
    if (tooltip) tooltip.style.display = 'none';
}

function endEnvGame() {
    envActive = false;
    clearInterval(envIntervalId);
    alert("หมดเวลา! คุณทำคะแนนได้: " + envScore);
    resetEnvGame();
}

function resetEnvGame() {
    if (envIntervalId) clearInterval(envIntervalId);
    envActive = false;
    const overlay = document.getElementById('start-overlay');
    const trash = document.getElementById('active-trash');
    if (overlay) overlay.style.display = 'flex';
    if (trash) trash.style.display = 'none';
    const timer = document.getElementById('env-timer');
    const score = document.getElementById('env-score');
    if (timer) timer.innerText = '30';
    if (score) score.innerText = '0';
    hideTooltip();
}

// --- 4. Energy Game ---
// --- 4. Word Guessing Game (ภารกิจทายคำมหัศจรรย์) ---
let wordScore = 0;
let wordCurrentLevel = 0;
let userGuess = [];

const wordQuests = [
    { image: 'img/1.png', word: ['พลัง', 'งาน', 'แสง', 'อาทิตย์'], options: ['พลัง', 'อาทิตย์', 'ทด', 'แสง', 'งาน', 'จลน์', 'ศักย์'], hint: 'พลังงานจากแผ่รังสีของดวงอาทิตย์ที่ส่องมายังโลก สามารถเปลี่ยนเป็นไฟฟ้าหรือความร้อนได้โดยไม่มีวันหมด' },
    { image: 'img/2.png', word: ['พลัง', 'งาน', 'นิว', 'เคลียร์'], options: ['อากาศ', 'ศักย์', 'งาน', 'พลัง', 'จลน์', 'เคลียร์', 'น้ำ', 'นิว'], hint: 'พลังงานที่ถูกปลดปล่อยออกมาจากนิวเคลียสของอะตอม ผ่านกระบวนการแตกตัวหรือรวมตัว ให้ความร้อนมหาศาลเพื่อผลิตไฟฟ้า' },
    { image: 'img/3.png', word: ['พลัง', 'งาน', 'กล'], options: ['จลน์', 'ไฟ', 'ฟ้า', 'งาน', 'กล', 'พลัง', 'แสง', 'อาทิตย์'], hint: 'พลังงานที่เกี่ยวข้องกับการเคลื่อนที่หรือตำแหน่งของวัตถุ เกิดจากผลรวมของพลังงานจลน์และพลังงานศักย์' },
    { image: 'img/4.png', word: ['พลัง', 'งาน', 'สะอาด'], options: ['สะอาด', 'พลัง', 'แม่บ้าน', 'งาน', 'โซลาร์', 'เซลล์', 'กล', 'ศักย์'], hint: 'พลังงานที่ได้จากแหล่งธรรมชาติที่ไม่สร้างมลพิษหรือก๊าซเรือนกระจกในระหว่างการผลิต เช่น ลม แสงอาทิตย์ และน้ำ' },
    { image: 'img/5.png', word: ['โซ', 'ลาร์', 'เซลล์'], options: ['ไม', 'เซลล์', 'ไฟ', 'ฟ้า', 'โซ', 'งาน', 'ลาร์', 'อา'], hint: 'อุปกรณ์อิเล็กทรอนิกส์ที่ทำจากสารกึ่งตัวนำ ทำหน้าที่เปลี่ยนพลังงานแสงอาทิตย์ให้เป็นพลังงานไฟฟ้ากระแสตรงโดยตรง' },
    { image: 'img/7.png', word: ['พลัง', 'งาน', 'ศักย์'], options: ['พลัง', 'จลน์', 'กล', 'ศักย์', 'ไฟ', 'ฟ้า', 'งาน', 'เคลียร์'], hint: 'พลังงานที่สะสมอยู่ในวัตถุอันเนื่องมาจากตำแหน่ง เช่น วัตถุที่อยู่บนที่สูง หรือแรงอัดในสปริง' },
    { image: 'img/8.png', word: ['พลัง', 'งาน', 'น้ำ'], options: ['น้ำ', 'ไฟ', 'จลน์', 'อากาศ', 'พลัง', 'นิว', 'งาน', 'เซลล์'], hint: 'การใช้แรงระเบิดหรือการไหลของน้ำจากที่สูงลงสู่ที่ต่ำ เพื่อหมุนกังหันผลิตกระแสไฟฟ้า เช่น ในเขื่อนหรือฝาย' },
    { image: 'img/9.png', word: ['ความ', 'ร้อน', 'ใต้', 'พิภพ'], options: ['พลัง', 'ใต้', 'งาน', 'พิภพ', 'อุณหภูมิ', 'ความ', 'ร้อน', 'ไฟ'], hint: 'พลังงานความร้อนที่อยู่ใต้ผิวโลก ในรูปของไอน้ำหรือน้ำร้อน ซึ่งสามารถนำมาหมุนกังหันเพื่อผลิตไฟฟ้าได้' },
    { image: 'img/10.png', word: ['คลื่น', 'ทะเล',], options: ['คลื่น', 'ทราย', 'ทะเล', 'ลม', 'พลัง', 'งาน', 'แสง', 'ร้อน'], hint: 'การนำพลังงานจากการเคลื่อนที่ของคลื่นบนผิวน้ำทะเลมาเปลี่ยนเป็นไฟฟ้า เป็นพลังงานหมุนเวียนที่คาดการณ์ได้ยากแต่มีมหาศาล' },
    { image: 'img/11.png', word: ['ไฮ', 'โดร', 'เจน', 'สี', 'เขียว'], options: ['ไฮ', 'โดร', 'เจน', 'สอง', 'สี', 'เขียว', 'ใบ', 'ไม้'], hint: 'ก๊าซไฮโดรเจนที่ผลิตโดยการแยกน้ำด้วยไฟฟ้า (Electrolysis) โดยใช้พลังงานหมุนเวียน ทำให้ไม่มีการปล่อยก๊าซคาร์บอนในกระบวนการ' },
    { image: 'img/12.png', word: ['ไม', 'โคร', 'กริด'], options: ['ไม', 'โคร', 'คาว', 'กริด', 'เครา', 'สูง', 'แสง', 'เซลล์'], hint: 'ระบบไฟฟ้าขนาดเล็กที่สามารถบริหารจัดการพลังงานได้ด้วยตัวเอง ทั้งผลิต ใช้ และเก็บสำรอง โดยสามารถแยกตัวทำงานอิสระจากโครงข่ายหลักได้' },
    { image: 'img/13.png', word: ['ซี', 'โอ', 'ทู'], options: ['ซี', 'ศิวัช', 'โอ', 'ทู', 'ขนม', 'ลม', 'พลัง', 'งาน'], hint: 'ก๊าซคาร์บอนไดออกไซด์ที่เป็นผลจากการเผาไหม้และกิจกรรมของมนุษย์ เป็นตัวการหลักที่ทำให้เกิดปรากฏการณ์เรือนกระจก' },
    { image: 'img/14.png', word: ['คาร์', 'บอน', 'เคร', 'ดิต',], options: ['คาร์', 'ซี', 'โอ', 'ทู', 'บอน', 'เคร', 'การ์ด', 'ดิต'], hint: 'สิทธิที่เกิดจากการลดการปล่อยก๊าซเรือนกระจก ซึ่งสามารถนำไปซื้อขายเพื่อชดเชยการปล่อยก๊าซขององค์กรอื่นได้' },
    { image: 'img/15.png', word: ['คาร์', 'บอน', 'ฟุต', 'ปริ้น'], options: ['ฟุต', 'คาร์', 'กล', 'ศักย์', 'บอน', 'ฟ้า', 'ปริ้น', 'เคลียร์'], hint: 'ปริมาณก๊าซเรือนกระจกทั้งหมดที่ปล่อยออกมาจากกิจกรรม ผลิตภัณฑ์ หรือองค์กร โดยวัดเป็นปริมาณเทียบเท่าคาร์บอนไดออกไซด์' },
    { image: 'img/16.png', word: ['คาร์', 'บอน', 'ต่ำ'], options: ['ไม', 'คาร์', 'ไฟ', 'บอน', 'โซ', 'ต่ำ', 'ลาร์', 'อา'], hint: 'แนวคิดหรือกิจกรรมที่มุ่งเน้นการลดการปล่อยก๊าซคาร์บอนไดออกไซด์ให้น้อยที่สุด เพื่อมุ่งสู่สังคมที่เป็นมิตรต่อสิ่งแวดล้อม' },
    { image: 'img/17.png', word: ['วัฏ', 'จักร', 'คาร์', 'บอน'], options: ['จักร', 'ไฟ', 'วัฏ', 'งาน', 'หิน', 'บอน', 'คาร์', 'ฟ้า'], hint: 'กระบวนการหมุนเวียนของธาตุคาร์บอนในชั้นบรรยากาศ มหาสมุทร และสิ่งมีชีวิต ผ่านการสังเคราะห์แสงและการหายใจ' },
    { image: 'img/18.png', word: ['ก๊าซ', 'เรือน', 'กระ', 'จก'], options: ['ทะเล', 'วัด', 'เรือน', 'กระ', 'จก', 'ไฟ', 'ก๊าซ', 'ฟ้า'], hint: 'กลุ่มก๊าซที่กักเก็บความร้อนไว้ในชั้นบรรยากาศโลก เช่น มีเทน และไนตรัสออกไซด์ ทำให้เกิดความสมดุลของอุณหภูมิแต่หากมีมากไปจะส่งผลเสีย' },
    { image: 'img/19.png', word: ['ภา', 'วะ', 'โลก' ,'ร้อน'], options: ['อากาศ', 'ภา', 'งาน', 'วะ', 'จลน์', 'ร้อน', 'โลก', 'นิว'], hint: 'การเพิ่มขึ้นของอุณหภูมิเฉลี่ยของโลกอันเนื่องมาจากการสะสมของก๊าซเรือนกระจกที่มากเกินไป ส่งผลให้สภาพภูมิอากาศแปรปรวน' },
    { image: 'img/20.png', word: ['ถ่าน', 'หิน'], options: ['พลัง', 'อาทิตย์', 'ถ่าน', 'แสง', 'งาน', 'หิน', 'ศักย์'], hint: 'เชื้อเพลิงฟอสซิลที่เกิดจากการทับถมของซากพืชเป็นเวลานาน ให้ความร้อนสูงแต่ปล่อยมลพิษและก๊าซเรือนกระจกปริมาณมาก' }

];

// สมมติชื่อ Array คือ wordList
function getNextWord() {
    // เดิม: currentWord = wordList[currentIndex++];

    // ใหม่: สุ่มจาก List
    const randomIndex = Math.floor(Math.random() * wordList.length);
    const selectedWord = wordList[randomIndex];

    // กรณีไม่อยากให้สุ่มได้คำซ้ำ (Optional)
    // wordList.splice(randomIndex, 1); 

    return selectedWord;
}

function startWordGame() {
    wordScore = 0;
    wordCurrentLevel = 0;
    document.getElementById('word-start-overlay').style.display = 'none';
    loadWordQuest();
}

function loadWordQuest() {
    const quest = wordQuests[wordCurrentLevel];
    // เปลี่ยนมาสร้างอาเรย์ว่างตามจำนวน "คำ" ไม่ใช่จำนวนตัวอักษร
    userGuess = new Array(quest.word.length).fill('');

    document.getElementById('word-level').innerText = wordCurrentLevel + 1;

    const imageContainer = document.getElementById('word-image');
    imageContainer.innerHTML = `<img src="${quest.image}" class="w-180 h-160 object-contain rounded-2xl shadow-sm bg-white p-2">`;

    // 1. สร้างช่องว่าง (Slots) - ปรับให้กว้างตามเนื้อหา (min-width)
    const slotsContainer = document.getElementById('word-slots');
    slotsContainer.innerHTML = '';
    userGuess.forEach((_, i) => {
        const slot = document.createElement('div');
        // ใช้ min-w-[3rem] และ px-2 เพื่อให้ช่องขยายตามตัวหนังสือ
        slot.className = 'min-w-[3.5rem] h-14 border-b-4 border-yellow-500 flex items-center justify-center text-2xl font-bold text-dark-green bg-white rounded-t-lg shadow-sm px-2 mx-1';
        slot.id = `slot-${i}`;
        slotsContainer.appendChild(slot);
    });

    // 2. สร้างปุ่มตัวเลือก (Options) - ปรับให้ขนาดพอดีคำ
    const optionsContainer = document.getElementById('word-options');
    optionsContainer.innerHTML = '';
    [...quest.options].sort(() => Math.random() - 0.5).forEach(text => {
        const btn = document.createElement('button');
        // ใช้ px-4 เพื่อให้ปุ่มกว้างพอดีกับคำภาษาไทย
        btn.className = 'bg-white border-2 border-yellow-400 min-w-[3rem] h-12 px-4 rounded-xl text-lg font-bold hover:bg-yellow-100 active:translate-y-1 transition shadow-sm flex items-center justify-center';
        btn.innerText = text;
        btn.onclick = () => fillChar(text); // ส่งคำทั้งคำไปเติม
        optionsContainer.appendChild(btn);
    });
}

function fillChar(char) {
    const emptyIndex = userGuess.indexOf('');
    if (emptyIndex !== -1) {
        userGuess[emptyIndex] = char;
        document.getElementById(`slot-${emptyIndex}`).innerText = char;
    }
}

function clearWord() {
    const quest = wordQuests[wordCurrentLevel];
    userGuess = new Array(quest.word.length).fill('');
    userGuess.forEach((_, i) => {
        document.getElementById(`slot-${i}`).innerText = '';
    });
}

// ค้นหาฟังก์ชัน submitWord และแทนที่ด้วยโค้ดด้านล่างนี้
function submitWord() {
    const quest = wordQuests[wordCurrentLevel];
    const answer = userGuess.join('');
    const correctAnswer = quest.word.join('');
    const feedbackEl = document.getElementById('word-feedback');

    if (answer === correctAnswer) {
        feedbackEl.innerText = "ถูกต้องแล้ว! 🎉";
        feedbackEl.className = "h-8 text-lg font-bold text-green-600";

        setTimeout(() => {
            wordCurrentLevel++;
            feedbackEl.innerText = ""; // ล้างข้อความก่อนขึ้นด่านใหม่
            if (wordCurrentLevel < wordQuests.length) {
                loadWordQuest();
            } else {
                alert("ยินดีด้วย! คุณผ่านครบทุกด่านแล้ว");
                resetEnergyGame();
            }
        }, 1500);
    } else {
        feedbackEl.innerText = "ยังไม่ถูกนะ! ลองใหม่อีกครั้ง หรือดูคำใบ้: " + quest.hint;
        feedbackEl.className = "h-8 text-lg font-bold text-red-500";

        // ล้างคำตอบให้อัตโนมัติหลังจากแสดงข้อความผิด
        setTimeout(() => {
            clearWord();
        }, 2000);
    }
}

// เพิ่มการล้าง Feedback ใน loadWordQuest ด้วย (กันค้างจากด่านที่แล้ว)
function loadWordQuest() {
    const quest = wordQuests[wordCurrentLevel];
    userGuess = new Array(quest.word.length).fill('');

    // ล้างข้อความ Feedback
    const feedbackEl = document.getElementById('word-feedback');
    if (feedbackEl) feedbackEl.innerText = "";

    document.getElementById('word-level').innerText = wordCurrentLevel + 1;

    const imageContainer = document.getElementById('word-image');
    imageContainer.innerHTML = `<img src="${quest.image}" class="w-full max-w-xl h-80 md:h-[400px] object-contain rounded-2xl shadow-sm bg-white p-2">`;

    const slotsContainer = document.getElementById('word-slots');
    slotsContainer.innerHTML = '';
    userGuess.forEach((_, i) => {
        const slot = document.createElement('div');
        slot.className = 'min-w-[3.5rem] h-14 border-b-4 border-yellow-500 flex items-center justify-center text-2xl font-bold text-dark-green bg-white rounded-t-lg shadow-sm px-2 mx-1';
        slot.id = `slot-${i}`;
        slotsContainer.appendChild(slot);
    });

    const optionsContainer = document.getElementById('word-options');
    optionsContainer.innerHTML = '';
    [...quest.options].sort(() => Math.random() - 0.5).forEach(text => {
        const btn = document.createElement('button');
        btn.className = 'bg-white border-2 border-yellow-400 min-w-[3rem] h-12 px-4 rounded-xl text-lg font-bold hover:bg-yellow-100 active:translate-y-1 transition shadow-sm flex items-center justify-center';
        btn.innerText = text;
        btn.onclick = () => fillChar(text);
        optionsContainer.appendChild(btn);
    });
}

function resetEnergyGame() {
    const overlay = document.getElementById('word-start-overlay');
    if (overlay) overlay.style.display = 'flex';
    document.getElementById('word-score').innerText = '0';
}

// ตัวอย่างฟังก์ชันสร้างไอเทมในเกมสิ่งแวดล้อม
function createEnvItem(type) {
    const item = document.createElement('div');
    item.className = 'env-item';

    // เดิม: item.textContent = '🌳';
    // ใหม่: เตรียมไว้สำหรับใส่ภาพ
    item.style.width = '50px';
    item.style.height = '50px';
    item.style.backgroundSize = 'contain';
    item.style.backgroundRepeat = 'no-repeat';

    if (type === 'tree') {
        item.style.backgroundImage = "url('tree-image.png')"; // นำภาพมาใส่แทนที่นี่
    } else if (type === 'trash') {
        item.style.backgroundImage = "url('trash-image.png')"; // นำภาพมาใส่แทนที่นี่
    }

    return item;
}

// --- 5. Safety Game ---
let safetyFound = 0;
let safetyTime = 60;
let safetyActive = false;
let safetyInterval = null;

const safetyPoints = [
    { top: '20%', left: '15%', msg: 'สายไฟระโยงระยาง' },
    { top: '40%', left: '70%', msg: 'น้ำหกบนพื้น' },
    { top: '65%', left: '30%', msg: 'ไม่สวมหมวกนิรภัย' },
    { top: '10%', left: '50%', msg: 'วางของเกะกะ' },
    { top: '80%', left: '80%', msg: 'ปลั๊กไฟชำรุด' },
    { top: '50%', left: '10%', msg: 'เครื่องจักรไม่มีที่กั้น' },
    { top: '30%', left: '40%', msg: 'บันไดไม่มั่นคง' },
    { top: '75%', left: '55%', msg: 'สารเคมีไม่มีป้ายกำกับ' }
];

function startSafetyGame() {
    safetyActive = true;
    safetyFound = 0;
    safetyTime = 60;
    document.getElementById('safety-count').innerText = '0';
    document.getElementById('safety-timer').innerText = '60';
    document.getElementById('safety-start-overlay').style.display = 'none';
    renderSafetyPoints();
    if (safetyInterval) clearInterval(safetyInterval);
    safetyInterval = setInterval(() => {
        safetyTime--;
        document.getElementById('safety-timer').innerText = safetyTime;
        if (safetyTime <= 0) endSafetyGame();
    }, 1000);
}

function renderSafetyPoints() {
    const scene = document.getElementById('safety-scene');
    safetyPoints.forEach(p => {
        const dot = document.createElement('div');
        dot.className = 'safety-point w-12 h-12';
        dot.style.top = p.top;
        dot.style.left = p.left;
        dot.onclick = function () {
            if (!this.classList.contains('safety-found')) {
                this.classList.add('safety-found');
                safetyFound++;
                document.getElementById('safety-count').innerText = safetyFound;
                document.getElementById('safety-hint').innerText = "พบ: " + p.msg;
                if (safetyFound >= 8) endSafetyGame();
            }
        };
        scene.appendChild(dot);
    });
}

function endSafetyGame() {
    safetyActive = false;
    clearInterval(safetyInterval);
    let rank = safetyFound >= 8 ? "นักสืบมือโปร 🏆" : (safetyFound >= 4 ? "ผู้พิทักษ์รุ่นเยาว์" : "ผู้ช่วยฝึกหัด");
    alert("จบเกม! คุณพบจุดเสี่ยง " + safetyFound + " จุด\nระดับของคุณคือ: " + rank);
    resetSafetyGame();
}

function resetSafetyGame() {
    safetyActive = false;
    if (safetyInterval) clearInterval(safetyInterval);
    const scene = document.getElementById('safety-scene');
    if (scene) {
        scene.innerHTML = `<div class="absolute inset-0 flex items-center justify-center opacity-10 text-9xl">🏭</div>
        <div id="safety-start-overlay" class="absolute inset-0 bg-black/60 z-20 flex items-center justify-center">
            <button onclick="startSafetyGame()" class="bg-orange-500 text-white px-10 py-4 rounded-2xl text-2xl font-bold hover:scale-105 transition">เริ่มสืบสวน!</button>
        </div>`;
    }
}

// --- 6. Health Game ---
const canvas = document.getElementById("gameCanvas");
        const ctx = canvas.getContext("2d");
        const scoreElement = document.getElementById("scoreVal");
        const gameMsg = document.getElementById("game-msg");
        const finalScoreTxt = document.getElementById("final-score");

        const grid = 20; 
        let count = 0;
        let score = 0;
        let gameActive = true;
        
        // โหลดรูปภาพอาหารสุขภาพ
        const foodImg = new Image();
        foodImg.src = 'https://cdn-icons-png.flaticon.com/512/415/415733.png'; 

        let snake = {
            x: 160, y: 160,
            dx: grid, dy: 0,
            cells: [],
            maxCells: 4
        };

        let food = { x: 320, y: 320 };

        function getRandomInt(min, max) {
            return Math.floor(Math.random() * (max - min)) + min;
        }

        function resetGame() {
            snake.x = 160;
            snake.y = 160;
            snake.cells = [];
            snake.maxCells = 4;
            snake.dx = grid;
            snake.dy = 0;
            score = 0;
            scoreElement.innerHTML = score;
            gameActive = true;
            gameMsg.style.display = "none";
            
            // สุ่มที่อาหารใหม่
            food.x = getRandomInt(0, 20) * grid;
            food.y = getRandomInt(0, 20) * grid;
        }

        function loop() {
            if (!gameActive) return;

            requestAnimationFrame(loop);

            // ปรับความเร็วเกม (ยิ่งเลขน้อย ยิ่งเร็ว)
            if (++count < 7) return; 
            count = 0;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // ขยับงู
            snake.x += snake.dx;
            snake.y += snake.dy;

            // เช็กชนขอบ (ทะลุฝั่ง)
            if (snake.x < 0) snake.x = canvas.width - grid;
            else if (snake.x >= canvas.width) snake.x = 0;
            if (snake.y < 0) snake.y = canvas.height - grid;
            else if (snake.y >= canvas.height) snake.y = 0;

            // บันทึกตำแหน่งตัวงู
            snake.cells.unshift({x: snake.x, y: snake.y});
            if (snake.cells.length > snake.maxCells) snake.cells.pop();

            // วาดอาหาร (รูปแอปเปิ้ล)
            if (foodImg.complete) {
                ctx.drawImage(foodImg, food.x, food.y, grid, grid);
            } else {
                // Fallback กรณีรูปยังไม่โหลด
                ctx.fillStyle = '#e74c3c';
                ctx.fillRect(food.x, food.y, grid - 1, grid - 1);
            }

            // วาดงู
            snake.cells.forEach(function(cell, index) {
                // ส่วนหัวให้สีเข้มกว่า
                ctx.fillStyle = (index === 0) ? '#1e8449' : '#27ae60';
                
                // วาดตัวงูให้โค้งมนเล็กน้อย
                ctx.beginPath();
                ctx.roundRect(cell.x, cell.y, grid - 1, grid - 1, 4);
                ctx.fill();

                // เช็กเมื่องูกินอาหาร
                if (cell.x === food.x && cell.y === food.y) {
                    snake.maxCells++;
                    score += 10;
                    scoreElement.innerHTML = score;
                    food.x = getRandomInt(0, 20) * grid;
                    food.y = getRandomInt(0, 20) * grid;
                }

                // เช็กชนตัวเอง
                for (let i = index + 1; i < snake.cells.length; i++) {
                    if (cell.x === snake.cells[i].x && cell.y === snake.cells[i].y) {
                        endGame();
                    }
                }
            });
        }

        function endGame() {
            gameActive = false;
            finalScoreTxt.innerText = "คะแนนของคุณคือ: " + score;
            gameMsg.style.display = "block";
        }

        // ควบคุมด้วย WASD
        document.addEventListener('keydown', function(e) {
            if (!gameActive) return;
            
            const key = e.key.toLowerCase();
            if (key === 'a' && snake.dx === 0) {
                snake.dx = -grid; snake.dy = 0;
            } else if (key === 'w' && snake.dy === 0) {
                snake.dy = -grid; snake.dx = 0;
            } else if (key === 'd' && snake.dx === 0) {
                snake.dx = grid; snake.dy = 0;
            } else if (key === 's' && snake.dy === 0) {
                snake.dy = grid; snake.dx = 0;
            }
        });

        // เริ่มเกม
        requestAnimationFrame(loop);

let currentRotation = 0; // เก็บค่าองศาล่าสุดไว้

function spinWheel() {
    const wheel = document.getElementById('wheel');
    const title = document.getElementById('knowledge-title');
    const text = document.getElementById('knowledge-text');
    const img = document.getElementById('knowledge-img');

    // 1. สุ่มองศาการหมุน (หมุนอย่างน้อย 5 รอบ + สุ่มองศาเพิ่ม)
    const extraDegree = Math.floor(Math.random() * 360);
    const totalSpin = 1800 + extraDegree; 
    currentRotation += totalSpin; // บวกเพิ่มจากองศาเดิม

    // 2. สั่งให้วงล้อหมุน
    wheel.style.transform = `rotate(${currentRotation}deg)`;

    // 3. ระหว่างหมุน ให้แสดงข้อความว่ากำลังสุ่ม
    title.innerText = "กำลังสุ่มความรู้...";
    text.innerText = "รอสักครู่ วงล้อกำลังทำงาน...";
    img.style.display = 'none';

    // 4. เมื่อหมุนเสร็จ (รอ 4 วินาทีเท่ากับ CSS transition) ให้แสดงข้อมูล
    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * knowledgeData.length);
        const item = knowledgeData[randomIndex];

        title.innerText = item.title;
        text.innerText = item.text;
        
        if (item.img) {
            img.src = item.img;
            img.style.display = 'block';
        }
    }, 4000); 
}

// ข้อมูลตัวอย่าง (ตรวจสอบให้แน่ใจว่ามีตัวแปรนี้อยู่ในไฟล์)
const knowledgeData = [
    { 
        title: "พลังงานแสงอาทิตย์", 
        text: "การเปลี่ยนแสงแดดเป็นไฟฟ้า เปรียบเหมือน 'พาวเวอร์แบงค์ธรรมชาติ' ที่ชาร์จไฟได้ฟรีตลอดกาลและไม่มีวันหมด", 
        img: "01.png" 
    },
    { 
        title: "Water Footprint", 
        text: "ปริมาณน้ำทั้งหมดที่ใช้ผลิตสินค้า 1 ชิ้น เปรียบเหมือน 'ค่าน้ำที่ซ่อนอยู่ในสินค้า' แม้ตัวสินค้าจะดูแห้งแต่ใช้น้ำผลิตมหาศาล", 
        img: "wast/1.png" 
    },
    { 
        title: "ไฮโดรเจนสีเขียว", 
        text: "ผลิตจากน้ำและพลังงานสะอาด 100% เปรียบเหมือน 'อาหารออร์แกนิก' ที่สะอาดทั้งวัตถุดิบและกระบวนการผลิต ไม่ทำลายโลก", 
        img: "wast/1.png" 
    },
    { 
        title: "ไฮโดรเจนสีน้ำเงิน", 
        text: "ผลิตจากก๊าซธรรมชาติแต่มีการกักเก็บก๊าซพิษไว้ เปรียบเหมือน 'การกวาดบ้านแล้วซ่อนฝุ่นไว้ใต้พรม' เพื่อไม่ให้ฝุ่นฟุ้งกระจาย", 
        img: "wast/1.png" 
    },
    { 
        title: "ไฮโดรเจนสีเทา", 
        text: "ผลิตจากก๊าซธรรมชาติแต่ปล่อยก๊าซพิษทิ้งเลย เปรียบเหมือน 'รถที่ปล่อยควันดำ' ขณะวิ่ง แม้จะไปถึงที่หมายแต่ทิ้งมลพิษไว้", 
        img: "wast/1.png" 
    },
    { 
        title: "ไฮโดรเจนสีดำ", 
        text: "ผลิตจากถ่านหินซึ่งสกปรกที่สุด เปรียบเหมือน 'การเผาป่าเอาฟืน' ได้พลังงานมาแต่แลกด้วยมลพิษมหาศาล", 
        img: "wast/1.png" 
    },
    { 
        title: "ไฮโดรเจนสีชมพู", 
        text: "ผลิตโดยใช้ไฟฟ้าจากโรงไฟฟ้านิวเคลียร์ เปรียบเหมือน 'รถไฟฟ้าที่ชาร์จจากนิวเคลียร์' ปลายทางสะอาดแต่ต้นทางมีขยะนิวเคลียร์", 
        img: "wast/1.png" 
    },
    { 
        title: "คาร์บอนนิวทรัล", 
        text: "การทำให้อัตราการปล่อยก๊าซพิษเป็นศูนย์ เปรียบเหมือน 'การคุมน้ำหนัก' กินเข้าไปเท่าไหร่ต้องเบิร์นออกให้หมดเพื่อไม่ให้อ้วนขึ้น", 
        img: "wast/1.png" 
    },
    { 
        title: "พลังงานไฮบริด", 
        text: "การผสมผสานแหล่งพลังงานหลายแบบ เปรียบเหมือน 'ร้านอาหารที่มีทั้งหน้าร้านและเดลิเวอรี่' เพื่อให้ธุรกิจรันได้ตลอดไม่สะดุด", 
        img: "wast/1.png" 
    },
    { 
        title: "ก๊าซเรือนกระจก", 
        text: "ก๊าซที่กักเก็บความร้อนไว้ในโลก เปรียบเหมือน 'ผ้าห่มหนาๆ ในห้องที่แอร์เสีย' ยิ่งผ้าหนาเท่าไหร่ เราก็ยิ่งร้อนอบอ้าวมากขึ้น", 
        img: "02.png" 
    },
    { 
        title: "ยูโทรฟิเคชัน", 
        text: "น้ำเน่าเพราะสารอาหารเยอะเกินจนสาหร่ายโตผิดปกติ เปรียบเหมือน 'เทน้ำหวานลงตู้ปลา' จนมดขึ้นและปลาขาดใจตาย", 
        img: "wast/1.png" 
    },
    { 
        title: "ไมโครพลาสติก", 
        text: "เศษพลาสติกจิ๋วที่ปนเปื้อนในธรรมชาติ เปรียบเหมือน 'ฝุ่นในอาหาร' มองไม่เห็น กินแล้วไม่ตายทันทีแต่สะสมจนอันตราย", 
        img: "03.png" 
    },
    { 
        title: "แบตเตอรี่กักเก็บพลังงาน", 
        text: "ระบบเก็บไฟฟ้าไว้ใช้ยามจำเป็น เปรียบเหมือน 'ถังพักน้ำบนดาดฟ้า' เก็บน้ำไว้ใช้สำรองตอนที่น้ำประปาไม่ไหล", 
        img: "wast/1.png" 
    }
];

/* --- ส่วนที่ต้องแก้ไข/เพิ่มเติมใน script.js --- */

// สร้างตัวแปรส่วนกลางสำหรับจัดการเวลา
let selectedDuration = 30; // ค่าเริ่มต้น
let gameInterval = null;
let timeLeft = 0;

// 1. ฟังก์ชันเลือกเวลาก่อนเริ่มเกม
function setGameTimer(seconds) {
    selectedDuration = seconds;
    
    // อัปเดต UI ปุ่ม
    document.querySelectorAll('.time-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-dark-green', 'text-white');
        // ตรวจสอบจากเลขวินาทีในปุ่ม (สมมติว่าใช้ ID หรือ text)
        if (btn.innerText.includes(seconds === 30 ? "30" : seconds === 60 ? "1.00" : "1.30")) {
            btn.classList.add('active');
        }
    });
}

// 2. ฟังก์ชันเริ่มนับถอยหลังและลดหลอดเวลา (นำไปเรียกใช้ใน start ของทุกเกม)
function startGlobalTimer(onEndFunction) {
    timeLeft = selectedDuration;
    const progressBar = document.getElementById('game-progress-bar');
    
    if (gameInterval) clearInterval(gameInterval);

    gameInterval = setInterval(() => {
        timeLeft--;
        
        // คำนวณเปอร์เซ็นต์สำหรับหลอดเวลา
        const percentage = (timeLeft / selectedDuration) * 100;
        if (progressBar) {
            progressBar.style.width = percentage + "%";
            
            // เปลี่ยนสีตามเวลาที่เหลือ
            if (percentage < 20) progressBar.className = "bg-red-500 h-full transition-all";
            else if (percentage < 50) progressBar.className = "bg-yellow-500 h-full transition-all";
            else progressBar.className = "bg-green-500 h-full transition-all";
        }

        if (timeLeft <= 0) {
            clearInterval(gameInterval);
            if (onEndFunction) onEndFunction();
        }
    }, 1000);
}

function startHealthGame() {
    // เรียกใช้ตัวจับเวลาส่วนกลาง
    startGlobalTimer(() => {
        alert("จบภารกิจพลังชีวิต!");
        resetHealthGame();
    });
    
    // โค้ดเริ่มเกมงูเดิมของคุณ...
    // ในส่วน loop ของงู ให้ใช้ SNAKE_SPEED ในการกำหนด setTimeout หรือ interval
}