const products = [
    {
        id: 1,
        title: "كتاب: صدى الصمت القاتل",
        price: "مجاناً",
        oldPrice: "100 دمعة",
        sales: 5043,
        image: "book_cover_1.png",
        desc: "رسالة موجهة للشخص الذي يقرأ رسائلي ويعرف أنه المقصود ولكنه يختار الصمت.",
        confession: "كلما رأيت اسمك يضيء هاتفي، يقفز قلبي من مكانه، لكنني أتذكر أنك لا تراسلني إلا للمصلحة. أحبك بصمت قاتل."
    },
    {
        id: 2,
        title: "الرسالة التي لم أرسلها أبداً",
        price: "0.99 كبرياء",
        oldPrice: "1000 كبرياء",
        sales: 120,
        image: "book_cover_2.png",
        desc: "اعتراف متأخر جداً بعد فوات الأوان.",
        confession: "كنت أريد أن أقول لك 'ابق' في تلك الليلة، لكن كبريائي قال 'اذهب'. الآن أنا وكبريائي وحيدان جداً."
    },
    {
        id: 3,
        title: "ندم منتصف الليل",
        price: "50 أرق",
        oldPrice: "راحة بال",
        sales: 8900,
        image: "book_cover_3.png",
        desc: "خواطر الساعة الثالثة فجراً.",
        confession: "أتساءل إن كنت تفكر بي كما أفكر بك، أم أنني مجرد عابر سبيل في ذاكرتك المزدحمة؟"
    },
    {
        id: 4,
        title: "لماذا اخترته هو؟",
        price: "مجاناً",
        oldPrice: "قلب كامل",
        sales: 300,
        image: "book_cover_1.png",
        desc: "تساؤلات لا إجابة لها.",
        confession: "كان يمكننا أن نكون رائعين معاً، لكنك فضلت من يكسرك. أتمنى أن تكون سعيداً، كذباً."
    },
    {
        id: 5,
        title: "أحبك يا صديقي (للأسف)",
        price: "Friendzone",
        oldPrice: "Love",
        sales: 9999,
        image: "book_cover_2.png",
        desc: "مأساة المنطقة الصديقة.",
        confession: "عندما تقول لي 'أنت كأخي'، أشعر برغبة في الصراخ. لست أخاك، أنا الشخص الذي يحب تفاصيلك."
    },
    {
        id: 6,
        title: "بلوك بمليون أحبك",
        price: "1 Block",
        oldPrice: "Chat History",
        sales: 450,
        image: "book_cover_3.png",
        desc: "النهاية الرقمية للعلاقات.",
        confession: "حظرتك ليس لأنني أكرهك، بل لأنني أحبك لدرجة أن رؤية صورك تؤلمني."
    }
];

const productGrid = document.getElementById('productGrid');
const modal = document.getElementById('productModal');
const closeModal = document.querySelector('.close-modal');

// Render Products
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card" onclick="openProduct(${product.id})">
            <div class="card-img-wrap">
                <img src="${product.image}" alt="${product.title}" class="card-img">
                <span class="flash-badge">عرض خاطف</span>
            </div>
            <div class="card-details">
                <h3 class="card-title">${product.title}</h3>
                <div class="price-row">
                    <span class="price">${product.price}</span>
                    <span class="old-price">${product.oldPrice}</span>
                </div>
                <span class="sales-count">تم بيع ${product.sales} قطعة</span>
            </div>
        </div>
    `).join('');
}

// Open Modal
function openProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    document.getElementById('modalImg').src = product.image;
    document.getElementById('modalTitle').textContent = product.title;
    document.getElementById('modalPrice').textContent = product.price;
    document.getElementById('modalOldPrice').textContent = product.oldPrice;
    document.getElementById('modalDesc').textContent = product.desc;
    document.getElementById('modalConfession').textContent = `"${product.confession}"`;
    
    modal.classList.remove('hidden');
}

// Close Modal
closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
});

// Sidebar Timer
function startTimer(duration, display) {
    let timer = duration, minutes, seconds;
    setInterval(function () {
        minutes = parseInt(timer / 60, 10);
        seconds = parseInt(timer % 60, 10);

        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        display.textContent = "00:" + minutes + ":" + seconds;

        if (--timer < 0) {
            timer = duration;
        }
    }, 1000);
}

// Toast System
const toastNames = ["نور", "أحمد", "سارة", "خالد", "ليلى", "يوسف", "مريم"];
const toastItems = ["رسالة وداع", "كتاب النسيان", "اعتراف آخر الليل", "قصيدة دمعة"];

function showToast() {
    const toast = document.getElementById('toast');
    const name = toastNames[Math.floor(Math.random() * toastNames.length)];
    const item = toastItems[Math.floor(Math.random() * toastItems.length)];
    
    toast.querySelector('.toast-name').textContent = name;
    toast.querySelector('.toast-action').textContent = `اشترى للتو "${item}"`;
    
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 4000);
}

// Initialize
window.onload = function () {
    renderProducts();
    
    // Start Sidebar Timer (15 minutes)
    const display = document.querySelector('#sidebar-timer');
    startTimer(15 * 60, display);

    // Constant Toast Loop
    setInterval(showToast, 6000 + Math.random() * 5000); // Every 6-11 seconds
    setTimeout(showToast, 2000); // First one
};
