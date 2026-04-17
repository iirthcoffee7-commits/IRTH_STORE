 /**
 * بن إرث - المحرك التشغيلي للموقع
 * يعمل بكفاءة على الأندرويد، الآيفون، والكمبيوتر
 */

// 1. تعريف مكتبة الإيميل (تأكد من الـ ID الخاص بك)
(function() {
    emailjs.init("SBj6OWZkOOI6sEv-i"); 
})();

// 2. مخزن البيانات (السلة)
let cart = [];
const countElement = document.getElementById('count');
const checkoutSection = document.getElementById('checkout-section');
const orderSummary = document.getElementById('order-summary');

/**
 * 3. دالة إضافة المنتج للسلة
 * استدعاء مباشر من أزرار الـ HTML
 */
function addToCart(productName, price) {
    // إضافة المنتج للمصفوفة
    cart.push({ name: productName, price: price });
    
    // تحديث رقم العداد في الهيدر
    if (countElement) {
        countElement.innerText = cart.length;
        
        // تأثير بصري بسيط عشان المستخدم يحس إنه ضغط فعلاً
        countElement.style.transform = "scale(1.3)";
        setTimeout(() => countElement.style.transform = "scale(1)", 200);
    }

    // تنبيه للمستخدم (اختياري - يمكنك استبداله بتصميم أفضل لاحقاً)
    console.log(`تم إضافة ${productName} بنجاح`);
}

/**
 * 4. دالة عرض ملخص الطلب
 * تفتح قسم الـ Checkout وتجهز البيانات
 */
function showCheckout() {
    if (cart.length === 0) {
        alert("سلة التسوق فارغة، اختر قهوتك أولاً ☕");
        return;
    }

    // إظهار القسم
    checkoutSection.style.display = 'block';

    // بناء شكل الملخص داخل الـ HTML
    let total = 0;
    let htmlContent = '<ul style="list-style: none; padding: 0;">';

    cart.forEach((item, index) => {
        htmlContent += `
            <li style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #eee;">
                <span>${item.name}</span>
                <strong>${item.price} ج.م</strong>
            </li>`;
        total += item.price;
    });

    htmlContent += `</ul>`;
    htmlContent += `
        <div style="margin-top: 15px; text-align: left; font-size: 1.2rem; color: #0d5f5b;">
            <strong>الإجمالي: ${total} ج.م</strong>
        </div>`;

    orderSummary.innerHTML = htmlContent;

    // النزول لأسفل الصفحة بسلاسة للوصول للنموذج
    checkoutSection.scrollIntoView({ behavior: 'smooth' });
}

/**
 * 5. معالجة إرسال الفورم (EmailJS)
 */
document.getElementById('order-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // تجهيز البيانات للإرسال
    const serviceID = 'service_saic2ff';
    const templateID = 'template_6hnmz3u';

    const templateParams = {
        from_name: document.getElementById('user_name').value,
        phone: document.getElementById('user_phone').value,
        address: document.getElementById('user_address').value,
        order_details: cart.map(item => item.name).join(' - '),
        total_price: cart.reduce((sum, item) => sum + item.price, 0) + " ج.م"
    };

    // إرسال الإيميل
    emailjs.send(serviceID, templateID, templateParams)
        .then(() => {
            alert('تم استلام طلبك يا بطل! فريق بن إرث سيتواصل معك قريباً.');
            // تفريغ السلة وإعادة تشغيل الموقع
            cart = [];
            countElement.innerText = "0";
            checkoutSection.style.display = 'none';
            document.getElementById('order-form').reset();
        }, (err) => {
            alert('حدث خطأ أثناء الإرسال، برجاء المحاولة مرة أخرى.');
            console.error('EmailJS Error:', err);
        });
});

/**
 * 6. دالة إرسال البيانات للواتساب
 */
function sendWhatsApp() {
    const name = document.getElementById('user_name').value;
    const phone = document.getElementById('user_phone').value;
    const address = document.getElementById('user_address').value;
    
    if (!name || !phone) {
        alert("برجاء إدخال الاسم ورقم الموبايل أولاً");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const orderDetails = cart.map(item => item.name).join(', ');

    const message = encodeURIComponent(
        `*طلب جديد من متجر بن إرث* ☕\n\n` +
        `*الاسم:* ${name}\n` +
        `*الموبايل:* ${phone}\n` +
        `*العنوان:* ${address}\n` +
        `*الطلبات:* ${orderDetails}\n` +
        `*الإجمالي:* ${total} ج.م`
    );

    const whatsappNumber = "201212321072"; 
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
}