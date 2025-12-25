// ============================================
// ملف JavaScript الكامل لموقع الورشة - النسخة المحلية
// معدّل ليدعم الصور المحلية في مجلد images/
// ============================================

// بيانات الخدمات الستة - مسارات محلية
const servicesData = [
    {
        id: 1,
        title: "كهرباء السيارات",
        icon: "fas fa-bolt",
        description: "تشخيص وإصلاح كافة الأعطال الكهربائية والإلكترونية في السيارة، من بطارية وإنارة إلى أنظمة التحكم المتطورة.",
        // الصورة الرئيسية للبطاقة
        image: "images/services/electric_main.jpg",
        // صور المعرض لهذا القسم (يظهر عند الضغط على "مشاهدة المزيد")
        gallery: [
            "images/gallery/electric_1.jpg",  // الصورة 1 للكهرباء
            "images/gallery/electric_2.jpg",  // الصورة 2 للكهرباء
            "images/gallery/electric_3.jpg",  // الصورة 3 للكهرباء
            "images/gallery/electric_1.jpg"   // يمكنك استبدالها بصور أخرى
        ]
    },
    {
        id: 2,
        title: "صيانة السيارات",
        icon: "fas fa-tools",
        description: "صيانة دورية شاملة تغطي جميع أنظمة السيارة لضمان أداء مثالي وأمان على الطريق.",
        image: "images/services/maintenance_main.jpg",
        gallery: [
            "images/gallery/maintenance_1.jpg",  // صورة 1 للصيانة
            "images/gallery/maintenance_2.jpg",  // صورة 2 للصيانة
            "images/gallery/maintenance_3.jpg",  // صورة 3 للصيانة
            "images/gallery/maintenance_1.jpg"   // يمكنك استبدالها بصور أخرى
        ]
    },
    {
        id: 3,
        title: "ميكانيك السيارات",
        icon: "fas fa-cogs",
        description: "إصلاحات عميقة للمحرك، ناقل الحركة، نظام الفرامل والتعليق بأحدث الأدوات والتقنيات.",
        image: "images/services/mechanic_main.jpg",
        gallery: [
            "images/gallery/mechanic_1.jpg",  // صورة 1 للميكانيك
            "images/gallery/mechanic_2.jpg",  // صورة 2 للميكانيك
            "images/gallery/mechanic_3.jpg",  // صورة 3 للميكانيك
            "images/gallery/mechanic_1.jpg"   // يمكنك استبدالها بصور أخرى
        ]
    },
    {
        id: 4,
        title: "سمكرة سيارات",
        icon: "fas fa-hammer",
        description: "إصلاح الصدمات والدعسات باحترافية عالية، مع الحفاظ على الهيكل الأصلي للسيارة.",
        image: "images/services/bodywork_main.jpg",
        gallery: [
            "images/gallery/bodywork_1.jpg",  // صورة 1 للسمكرة
            "images/gallery/bodywork_2.jpg",  // صورة 2 للسمكرة
            "images/gallery/bodywork_3.jpg",  // صورة 3 للسمكرة
            "images/gallery/bodywork_1.jpg"   // يمكنك استبدالها بصور أخرى
        ]
    },
    {
        id: 5,
        title: "بويه سيارات",
        icon: "fas fa-paint-roller",
        description: "دهان عالي الجودة بتقنيات الرش الحديثة، مع ضمان توفير مطابقة كاملة للون الأصلي.",
        image: "images/services/painting_main.jpg",
        gallery: [
            "images/gallery/painting_1.jpg",  // صورة 1 للدهان
            "images/gallery/painting_2.jpg",  // صورة 2 للدهان
            "images/gallery/painting_3.jpg",  // صورة 3 للدهان
            "images/gallery/painting_1.jpg"   // يمكنك استبدالها بصور أخرى
        ]
    },
    {
        id: 6,
        title: "شفط بودي بدون سمكرة",
        icon: "fas fa-sun",
        description: "تقنية متطورة لإزالة الدعسات البسيطة دون الحاجة للسمكرة أو الدهان، مع الحفاظ على الطلاء الأصلي.",
        image: "images/services/dent_main.jpg",
        gallery: [
            "images/gallery/dent_1.jpg",  // صورة 1 لشفط البودي
            "images/gallery/dent_2.jpg",  // صورة 2 لشفط البودي
            "images/gallery/dent_3.jpg",  // صورة 3 لشفط البودي
            "images/gallery/dent_1.jpg"   // يمكنك استبدالها بصور أخرى
        ]
    }
];

// صور المعرض العام - اختيار أفضل 12 صورة من المعارض
const galleryImages = [
    "images/gallery/m_1.jpg",      // صورة كهرباء 1
    "images/gallery/m_2.jpg",   // صورة صيانة 1
    "images/gallery/m_3.jpg",      // صورة ميكانيك 1
    "images/gallery/m_4.jpg",      // صورة سمكرة 1
    "images/gallery/m_5.jpg",      // صورة بويه 1
    "images/gallery/m_6.jpg",          // صورة شفط بودي 1
    "images/gallery/m_7.jpg",      // صورة كهرباء 2
    "images/gallery/m_8.jpg",   // صورة صيانة 2
    "images/gallery/m_9.jpg",      // صورة ميكانيك 2
    "images/gallery/m_10.jpg",      // صورة سمكرة 2
    "images/gallery/m_11.jpg",  
    "images/gallery/m_12.jpg", 
    "images/gallery/m_13.jpg", 
    "images/gallery/m_14.jpg", 
    "images/gallery/m_15.jpg", 
    "images/gallery/m_16.jpg", 
    "images/gallery/m_17.jpg", 
    "images/gallery/m_18.jpg", 
    "images/gallery/m_19.jpg",     // صورة بويه 2
    "images/gallery/m_20.jpg"           // صورة شفط بودي 2
];

// متغيرات عامة للتحكم
let currentServiceIndex = 0;
let currentImageIndex = 0;

// ============================================
// 1. التهيئة الرئيسية عند تحميل الصفحة
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚗 موقع الورشة المتطورة جاهز للتشغيل - النسخة المحلية');
   
    // تحميل جميع المحتويات
    loadServices();
    loadGallery();
    initModalSystem();
    setupNavigation();
    setupScrollTopButton();
    setupFloatingContact();
    setupScrollAnimations();
   
    // اختبار الصور المحلية
    setTimeout(testLocalImages, 1000);
});

// ============================================
// 2. تحميل وعرض الخدمات
// ============================================

function loadServices() {
    const container = document.getElementById('servicesContainer');
    if (!container) {
        console.error('❌ عنصر servicesContainer غير موجود في HTML');
        return;
    }
   
    container.innerHTML = '';
   
    servicesData.forEach((service, index) => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.dataset.index = index;
       
        serviceCard.innerHTML = `
            <div class="service-image" style="background-image: url('${service.image}')">
                <div class="image-overlay"></div>
            </div>
            <div class="service-content">
                <h3 class="service-title">
                    <i class="${service.icon}"></i>
                    ${service.title}
                </h3>
                <p class="service-desc">${service.description}</p>
                <button class="view-more-btn" data-index="${index}">
                    <span>مشاهدة المزيد</span>
                    <i class="fas fa-arrow-left"></i>
                </button>
            </div>
        `;
       
        container.appendChild(serviceCard);
    });
   
    console.log(`✅ تم تحميل ${servicesData.length} خدمة`);
}

// ============================================
// 3. تحميل المعرض العام
// ============================================

function loadGallery() {
    const container = document.getElementById('mainGallery');
    if (!container) {
        console.error('❌ عنصر mainGallery غير موجود في HTML');
        return;
    }
   
    container.innerHTML = '';
   
    galleryImages.forEach((imgSrc, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
       
        galleryItem.innerHTML = `
            <img src="${imgSrc}"
                 alt="معرض الأعمال - ${index + 1}"
                 loading="lazy"
                 onerror="handleImageError(this)">
        `;
       
        // عند النقر على الصورة تفتح بحجم كبير
        galleryItem.addEventListener('click', function() {
            openLightbox(imgSrc, galleryImages, index);
        });
       
        container.appendChild(galleryItem);
    });
   
    console.log(`✅ تم تحميل ${galleryImages.length} صورة في المعرض العام`);
}

// ============================================
// 4. نظام النافذة المنبثقة للخدمات
// ============================================

function initModalSystem() {
    const modal = document.getElementById('serviceModal');
    const closeBtn = document.getElementById('modalClose');
    const prevBtn = document.getElementById('modalPrev');
    const nextBtn = document.getElementById('modalNext');
   
    if (!modal || !closeBtn) {
        console.warn('⚠️ عناصر النافذة المنبثقة غير موجودة في HTML');
        return;
    }
   
    // زر الإغلاق
    closeBtn.addEventListener('click', closeServiceModal);
   
    // إغلاق بالنقر خارج المحتوى
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeServiceModal();
        }
    });
   
    // إغلاق بمفتاح ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('active')) {
            closeServiceModal();
        }
    });
   
    // أزرار التنقل (إذا كانت موجودة)
    if (prevBtn) {
        prevBtn.addEventListener('click', showPreviousImage);
    }
   
    if (nextBtn) {
        nextBtn.addEventListener('click', showNextImage);
    }
}

function openServiceModal(serviceIndex) {
    const modal = document.getElementById('serviceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalGallery = document.getElementById('modalGallery');
    const modalCounter = document.getElementById('modalCounter');
   
    if (!modal || !modalTitle || !modalGallery) {
        console.error('❌ عناصر النافذة المنبثقة غير موجودة');
        return;
    }
   
    const service = servicesData[serviceIndex];
    currentServiceIndex = serviceIndex;
    currentImageIndex = 0;
   
    // تحديث عنوان النافذة
    modalTitle.textContent = service.title;
   
    // تفريغ وملء المعرض
    modalGallery.innerHTML = '';
    service.gallery.forEach((imgSrc, index) => {
        const imgContainer = document.createElement('div');
        imgContainer.className = 'modal-img-container';
        imgContainer.style.cssText = 'min-width: 100%; scroll-snap-align: center; display: flex; justify-content: center; align-items: center; padding: 10px;';
       
        const imgElement = document.createElement('img');
        imgElement.src = imgSrc;
        imgElement.alt = `${service.title} - صورة ${index + 1}`;
        imgElement.style.cssText = 'max-width: 100%; max-height: 500px; object-fit: contain; border-radius: 10px;';
       
        imgContainer.appendChild(imgElement);
        modalGallery.appendChild(imgContainer);
    });
   
    // تحديث عداد الصور
    updateImageCounter(modalCounter, 1, service.gallery.length);
   
    // إظهار النافذة
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
   
    // التمرير لبداية المعرض
    modalGallery.scrollLeft = 0;
   
    console.log(`🎬 فتح معرض ${service.title} (${service.gallery.length} صورة)`);
}

function showPreviousImage() {
    const modalGallery = document.getElementById('modalGallery');
    const modalCounter = document.getElementById('modalCounter');
    const service = servicesData[currentServiceIndex];
   
    if (!modalGallery || !service) return;
   
    const containerWidth = modalGallery.clientWidth;
    modalGallery.scrollLeft -= containerWidth;
   
    setTimeout(() => {
        const scrollPos = modalGallery.scrollLeft;
        const newIndex = Math.round(scrollPos / containerWidth);
        currentImageIndex = Math.max(0, newIndex);
       
        if (modalCounter) {
            updateImageCounter(modalCounter, currentImageIndex + 1, service.gallery.length);
        }
    }, 300);
}

function showNextImage() {
    const modalGallery = document.getElementById('modalGallery');
    const modalCounter = document.getElementById('modalCounter');
    const service = servicesData[currentServiceIndex];
   
    if (!modalGallery || !service) return;
   
    const containerWidth = modalGallery.clientWidth;
    const maxScroll = modalGallery.scrollWidth - containerWidth;
   
    if (modalGallery.scrollLeft < maxScroll) {
        modalGallery.scrollLeft += containerWidth;
       
        setTimeout(() => {
            const scrollPos = modalGallery.scrollLeft;
            const newIndex = Math.round(scrollPos / containerWidth);
            currentImageIndex = Math.min(service.gallery.length - 1, newIndex);
           
            if (modalCounter) {
                updateImageCounter(modalCounter, currentImageIndex + 1, service.gallery.length);
            }
        }, 300);
    }
}

function updateImageCounter(counterElement, current, total) {
    if (counterElement) {
        counterElement.textContent = `${current} / ${total}`;
    }
}

function closeServiceModal() {
    const modal = document.getElementById('serviceModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// ============================================
// 5. نظام التنقل والقائمة
// ============================================

function setupNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
   
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
       
        // إغلاق القائمة عند النقر على رابط
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
   
    // تحديث القائمة النشطة عند التمرير
    window.addEventListener('scroll', function() {
        updateActiveNavigation();
    });
}

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
   
    let currentSection = '';
   
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
       
        if (window.scrollY >= (sectionTop - 200)) {
            currentSection = section.getAttribute('id');
        }
    });
   
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// ============================================
// 6. زر العودة للأعلى
// ============================================

function setupScrollTopButton() {
    const scrollBtn = document.getElementById('scrollTop');
    if (!scrollBtn) return;
   
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });
   
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// 7. زر الاتصال العائم
// ============================================

function setupFloatingContact() {
    const floatIcon = document.querySelector('.float-icon');
    const floatMenu = document.querySelector('.float-menu');
    const noticeDot = document.querySelector('.float-notice');
   
    if (!floatIcon || !floatMenu) return;
   
    floatIcon.addEventListener('click', function(event) {
        event.stopPropagation();
        floatMenu.style.display = floatMenu.style.display === 'flex' ? 'none' : 'flex';
       
        // إخفاء نقطة الإشعار بعد أول استخدام
        if (noticeDot) {
            noticeDot.style.opacity = '0';
            setTimeout(() => {
                noticeDot.style.display = 'none';
            }, 500);
        }
    });
   
    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.contact-float')) {
            floatMenu.style.display = 'none';
        }
    });
   
    // منع إغلاق القائمة عند النقر داخلها
    floatMenu.addEventListener('click', function(event) {
        event.stopPropagation();
    });
}

// ============================================
// 8. تأثيرات التمرير والحركة
// ============================================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
   
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
   
    // مراقبة بطاقات الخدمات لإضافة تأثير الظهور
    document.querySelectorAll('.service-card').forEach(card => {
        observer.observe(card);
    });
   
    // مراقبة عناصر المعرض
    document.querySelectorAll('.gallery-item').forEach(item => {
        observer.observe(item);
    });
}

// ============================================
// 9. Lightbox للصور الكبيرة (للمعرض العام)
// ============================================

function openLightbox(imageSrc, imagesArray, startIndex) {
    // إنشاء عناصر الـ Lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.95);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
        animation: fadeIn 0.3s ease;
    `;
   
    lightbox.innerHTML = `
        <button class="lightbox-close" style="
            position: absolute;
            top: 20px;
            left: 20px;
            background: #e55039;
            color: white;
            border: none;
            width: 45px;
            height: 45px;
            border-radius: 50%;
            font-size: 1.8rem;
            cursor: pointer;
            z-index: 10;
            display: flex;
            justify-content: center;
            align-items: center;
        ">&times;</button>
       
        <img src="${imageSrc}" class="lightbox-image" style="
            max-width: 90%;
            max-height: 80vh;
            object-fit: contain;
            border-radius: 10px;
            animation: zoomIn 0.3s ease;
        " alt="صورة مكبرة">
       
        <button class="lightbox-prev" style="
            position: absolute;
            top: 50%;
            right: 20px;
            transform: translateY(-50%);
            background: rgba(255,255,255,0.2);
            color: white;
            border: none;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            font-size: 1.3rem;
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
        "><i class="fas fa-chevron-right"></i></button>
       
        <button class="lightbox-next" style="
            position: absolute;
            top: 50%;
            left: 20px;
            transform: translateY(-50%);
            background: rgba(255,255,255,0.2);
            color: white;
            border: none;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            font-size: 1.3rem;
            cursor: pointer;
            display: flex;
            justify-content: center;
            align-items: center;
        "><i class="fas fa-chevron-left"></i></button>
       
        <style>
            @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
            @keyframes zoomIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        </style>
    `;
   
    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';
   
    let currentIndex = startIndex;
    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
   
    // دالة تحديث الصورة
    function updateLightboxImage() {
        lightboxImage.style.opacity = '0';
        setTimeout(() => {
            lightboxImage.src = imagesArray[currentIndex];
            lightboxImage.style.opacity = '1';
        }, 150);
    }
   
    // أحداث الأزرار
    closeBtn.addEventListener('click', function() {
        document.body.removeChild(lightbox);
        document.body.style.overflow = 'auto';
    });
   
    lightbox.addEventListener('click', function(event) {
        if (event.target === lightbox) {
            document.body.removeChild(lightbox);
            document.body.style.overflow = 'auto';
        }
    });
   
    prevBtn.addEventListener('click', function() {
        currentIndex = (currentIndex - 1 + imagesArray.length) % imagesArray.length;
        updateLightboxImage();
    });
   
    nextBtn.addEventListener('click', function() {
        currentIndex = (currentIndex + 1) % imagesArray.length;
        updateLightboxImage();
    });
   
    // التنقل بالسهام
    document.addEventListener('keydown', function lightboxKeyHandler(event) {
        if (!document.body.contains(lightbox)) {
            document.removeEventListener('keydown', lightboxKeyHandler);
            return;
        }
       
        if (event.key === 'ArrowRight') prevBtn.click();
        if (event.key === 'ArrowLeft') nextBtn.click();
        if (event.key === 'Escape') closeBtn.click();
    });
}

// ============================================
// 10. معالجة أخطاء الصور
// ============================================

function handleImageError(imgElement) {
    console.warn(`⚠️ تعذر تحميل الصورة: ${imgElement.src}`);
   
    // إضافة كلاس للصورة المعطلة
    imgElement.classList.add('image-error');
   
    // يمكنك إضافة صورة بديلة هنا
    // imgElement.src = 'images/placeholder.jpg';
   
    // عرض رسالة بديلة
    imgElement.alt = 'الصورة غير متوفرة حالياً';
}

// ============================================
// 11. اختبار الصور المحلية
// ============================================

function testLocalImages() {
    console.log('🔍 جارٍ اختبار تحميل الصور المحلية...');
   
    const allImagesToTest = [];
    const missingImages = [];
   
    // جمع جميع الصور من servicesData
    servicesData.forEach(service => {
        allImagesToTest.push({
            src: service.image,
            type: 'service-main',
            title: service.title
        });
       
        service.gallery.forEach((imgSrc, index) => {
            allImagesToTest.push({
                src: imgSrc,
                type: 'service-gallery',
                title: `${service.title} - صورة ${index + 1}`
            });
        });
    });
   
    // جمع جميع الصور من galleryImages
    galleryImages.forEach((imgSrc, index) => {
        allImagesToTest.push({
            src: imgSrc,
            type: 'main-gallery',
            title: `معرض عام - صورة ${index + 1}`
        });
    });
   
    let testedCount = 0;
    const totalImages = allImagesToTest.length;
   
    if (totalImages === 0) {
        console.log('⚠️ لم يتم العثور على صور لاختبارها');
        return;
    }
   
    // اختبار كل صورة
    allImagesToTest.forEach(imageInfo => {
        const img = new Image();
       
        img.onload = function() {
            testedCount++;
            console.log(`✅ ${imageInfo.title}: ${imageInfo.src}`);
           
            if (testedCount === totalImages) {
                showTestResults(missingImages);
            }
        };
       
        img.onerror = function() {
            testedCount++;
            console.error(`❌ ${imageInfo.title}: ${imageInfo.src} - غير موجودة`);
            missingImages.push(imageInfo);
           
            if (testedCount === totalImages) {
                showTestResults(missingImages);
            }
        };
       
        img.src = imageInfo.src;
    });
   
    // دالة عرض النتائج
    function showTestResults(missing) {
        console.log('='.repeat(50));
       
        if (missing.length === 0) {
            console.log('🎉 تهانينا! جميع الصور المحلية موجودة وجاهزة.');
        } else {
            console.warn(`⚠️ يوجد ${missing.length} صورة مفقودة من أصل ${totalImages}`);
            console.log('📋 قائمة الصور المفقودة:');
           
            missing.forEach((missingImg, index) => {
                console.log(`${index + 1}. ${missingImg.title}`);
                console.log(`   المسار: ${missingImg.src}`);
            });
           
            console.log('\n💡 الحلول الممكنة:');
            console.log('1. تأكد من وجود المجلدات: images/services/ و images/gallery/');
            console.log('2. تأكد من أسماء الملفات مطابقة تماماً');
            console.log('3. تأكد أن الملفات لها امتداد .jpg أو .png');
            console.log('4. استخدم أسماء إنجليزية بدون مسافات');
        }
       
        console.log('='.repeat(50));
    }
}

// ============================================
// 12. أحداث النقر العامة
// ============================================

// أزرار "مشاهدة المزيد" في بطاقات الخدمات
document.addEventListener('click', function(event) {
    const viewMoreBtn = event.target.closest('.view-more-btn');
    if (viewMoreBtn) {
        const serviceIndex = parseInt(viewMoreBtn.dataset.index);
        if (!isNaN(serviceIndex)) {
            openServiceModal(serviceIndex);
        }
    }
});

// التمرير السلس للروابط الداخلية
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(event) {
        const href = this.getAttribute('href');
        if (href === '#' || href === '#!') return;
       
        const targetElement = document.querySelector(href);
        if (targetElement) {
            event.preventDefault();
            const offsetTop = targetElement.offsetTop - 80;
           
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// 13. CSS إضافي عبر JavaScript
// ============================================

const additionalCSS = `
    /* تأثير الظهور لبطاقات الخدمات */
    .service-card {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
   
    .service-card.visible {
        opacity: 1;
        transform: translateY(0);
    }
   
    /* صورة الخطأ */
    .image-error {
        border: 2px dashed #ccc;
        background: #f8f9fa;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #666;
        font-size: 0.9rem;
        min-height: 150px;
    }
   
    /* Lightbox إضافي */
    .lightbox-overlay {
        animation: fadeIn 0.3s ease !important;
    }
   
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
   
    /* تأثير عند تحميل الصور */
    .service-image {
        background-size: cover !important;
        background-position: center !important;
        transition: transform 0.5s ease;
    }
   
    .service-card:hover .service-image {
        transform: scale(1.05);
    }
   
    /* تحسين عرض النافذة المنبثقة على الجوال */
    @media (max-width: 768px) {
        .modal-content {
            width: 95% !important;
            max-height: 85vh !important;
        }
       
        .modal-gallery img {
            max-height: 300px !important;
        }
    }
`;

// إضافة الـ CSS الإضافي
const styleElement = document.createElement('style');
styleElement.textContent = additionalCSS;
document.head.appendChild(styleElement);

// ============================================
// 14. رسائل الترحيب والمعلومات
// ============================================

console.log('%c🚗 الورشة المتطورة - النسخة المحلية 🚗',
    'color: #1a365d; font-size: 18px; font-weight: bold; padding: 10px; background: linear-gradient(90deg, #f6b93b, #1a365d); color: white; border-radius: 5px;');

console.log('%c📍 مكة المكرمة | 📞 0550000000 | 🕗 8ص-10م',
    'color: #666; font-size: 14px; margin-top: 5px;');

console.log('%c📁 مسارات الصور المحلية مفعلة',
    'color: #27ae60; font-size: 12px; margin-top: 5px;');

// ============================================
// نهاية الملف
// ============================================