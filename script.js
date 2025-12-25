// بيانات الأطباق لكل قسم
const menuItems = {
    main: [
        {
            id: 1,
            name: "صابلي برستيج",
            image: "img/bristige.jfif",
            price: 1600.00,
            category: "main"
        },
        {
            id: 2,
            name: "Cigare",
            image: "img/cigare.jfif",
            price: 1700.00,
            category: "main"
        },
        {
            id: 3,
            name: "كعيكعات",
            image: "img/k3ik3at.jfif",
            price: 1600.00,
            category: "main"
        },
        {
            id: 4,
            name: "Coquillage",
            image: "img/coquillage.jfif",
            price: 1700.00,
            category: "main"
        },
        {
            id: 5,
            name: "غربية",
            image: "img/ghribia.jfif",
            price: 600.00,
            category: "main"
        },
        {
            id: 6,
            name: "مشوك",
            image: "img/mchawek.jfif",
            price: 1300.00,
            category: "main"
        },
        {
            id: 7,
            name: "قاطو النقاش",
            image: "img/nafas.jfif",
            price: 1400.00,
            category: "main"
        },
        {
            id: 8,
            name: "صابلي القاطيفة",
            image: "img/qatifa.jfif",
            price: 1100.00,
            category: "main"
        },
        {
            id: 9,
            name: "Les russes",
            image: "img/russes.jfif",
            price: 1300.00,
            category: "main"
        },
        {
            id: 10,
            name: "طاغتولات",
            image: "img/tartulat.jfif",
            price: 1500.00,
            category: "main"
        },
        {
            id: 11,
            name: "تشاراك العريان",
            image: "img/tsharaq3.jfif",
            price: 1400.00,
            category: "main"
        },
        {
            id: 12,
            name: "تشاراك المسكر",
            image: "img/tsharaqm.jfif",
            price: 1400.00,
            category: "main"
        }
    ],
    lesRusses: [
        {
            id: 13,
            name: "Les russes",
            image: "img/russes.jfif",
            price: 1300.00,
            category: "lesRusses"
        }
    ],
    qatifa: [
        {
            id: 14,
            name:"صابلي القاطيقة",
            image:"img/qatifa.jfif",
            price: 1100.00,
            category: "qatifa"
        },
    ],
    cigare: [
        {
            id: 15,
            name: "Cigare",
            image: "img/cigare/1.jfif",
            price: 1700.00,
            category: "cigare"
        },
        {
            id: 16,
            name: "Cigare",
            image: "img/cigare/2.jfif",
            price: 1700.00,
            category: "cigare"
        },
        {
            id: 17,
            name: "Cigare",
            image: "img/cigare/3.jfif",
            price: 1700.00,
            category: "cigare"
        },
        {
            id: 18,
            name: "Cigare",
            image: "img/cigare/4.jfif",
            price: 1700.00,
            category: "cigare"
        },
        {
            id: 19,
            name: "Cigare",
            image: "img/cigare/5.jfif",
            price: 1700.00,
            category: "cigare"
        },
        {
            id: 20,
            name: "Cigare",
            image: "img/cigare.jfif",
            price: 1700.00,
            category: "cigare"
        }
    ],
    coquillage: [
        {
            id: 21,
            name: "Coquillage",
            image: "img/coquillage.jfif",
            price: 1700.00,
            category: "coquillage"
        },
        {
            id: 22,
            name: "Coquillage",
            image: "img/coquillage/1.jfif",
            price: 1700.00,
            category: "coquillage"
        },
        {
            id: 23,
            name: "Coquillage",
            image: "img/coquillage/2.jfif",
            price: 1700.00,
            category: "coquillage"
        },
        {
            id: 24,
            name: "Coquillage",
            image: "img/coquillage/3.jfif",
            price: 1700.00,
            category: "coquillage"
        },
        {
            id: 25,
            name: "Coquillage",
            image: "img/coquillage/4.jfif",
            price: 1700.00,
            category: "coquillage"
        },
        {
            id: 26,
            name: "Coquillage",
            image: "img/coquillage/5.jfif",
            price: 1700.00,
            category: "coquillage"
        }
    ],
    k3ik3at: [
        {
            id: 27,
            name: "كعيكعات",
            image: "img/k3ik3at.jfif",
            price: 1600.00,
            category: "k3ik3at"
        },
        {
            id: 28,
            name: "كعيكعات",
            image: "img/k3ik3at/1.jfif",
            price: 1600.00,
            category: "k3ik3at"
        },
        {
            id: 29,
            name: "كعيكعات",
            image: "img/k3ik3at/2.jfif",
            price: 1600.00,
            category: "k3ik3at"
        },
        {
            id: 30,
            name: "كعيكعات",
            image: "img/k3ik3at/3.jfif",
            price: 1600.00,
            category: "k3ik3at"
        },
        {
            id: 31,
            name: "كعيكعات",
            image: "img/k3ik3at/4.jfif",
            price: 1600.00,
            category: "k3ik3at"
        }
    ],
    bristige: [
        {
            id: 32,
            name: "صابلي بريستيج",
            image: "img/bristige.jfif",
            price: 1600.00,
            category: "bristige"
        },
        {
            id: 33,
            name: "صابلي بريستيج",
            image: "img/bristige/1.jfif",
            price: 1600.00,
            category: "bristige"
        },{
            id: 34,
            name: "صابلي بريستيج",
            image: "img/bristige/2.jfif",
            price: 1600.00,
            category: "bristige"
        },{
            id: 35,
            name: "صابلي بريستيج",
            image: "img/bristige/3.jfif",
            price: 1600.00,
            category: "bristige"
        },{
            id: 36,
            name: "صابلي بريستيج",
            image: "img/bristige/4.jfif",
            price: 1600.00,
            category: "bristige"
        },{
            id: 37,
            name: "صابلي بريستيج",
            image: "img/bristige/5.jfif",
            price: 1600.00,
            category: "bristige"
        },{
            id: 38,
            name: "صابلي بريستيج",
            image: "img/bristige/6.jfif",
            price: 1600.00,
            category: "bristige"
        },{
            id: 39,
            name: "صابلي بريستيج",
            image: "img/bristige/7.jfif",
            price: 1600.00,
            category: "bristige"
        },{
            id: 40,
            name: "صابلي بريستيج",
            image: "img/bristige/8.jfif",
            price: 1600.00,
            category: "bristige"
        },{
            id: 41,
            name: "صابلي بريستيج",
            image: "img/bristige/9.jfif",
            price: 1600.00,
            category: "bristige"
        },{
            id: 42,
            name: "صابلي بريستيج",
            image: "img/bristige/10.jfif",
            price: 1600.00,
            category: "bristige"
        }
    ],
    tartulat: [
        {
            id: 43,
            name: "طاغتولات",
            image: "img/tartulat.jfif",
            price: 1500.00,
            category: "tartulat"
        }
    ],
    nafas: [
        {
            id: 44,
            name: "قاطو النفاس",
            image: "img/nafas.jfif",
            price: 1400.00,
            category: "nafas"
        }
    ],
    ghribia: [
        {
            id: 45,
            name: "غربية",
            image: "img/ghribia.jfif",
            price: 600.00,
            category: "ghribia"
        }
    ],
    ghribia: [
        {
            id: 45,
            name: "غربية",
            image: "img/ghribia.jfif",
            price: 600.00,
            category: "ghribia"
        }
    ],
    mchawek: [
        {
            id: 46,
            name: "مشوك",
            image: "img/mchawek.jfif",
            price: 1200.00,
            category: "mchawek"
        }
    ],
    tsharaq3: [
        {
            id: 47,
            name: "تشاراك العريان",
            image: "img/tsharaq3.jfif",
            price: 1400.00,
            category: "tsharaq3"
        }
    ],
    tsharaqm: [
        {
            id: 48,
            name: "تشاراك مسكر",
            image: "img/tsharaqm.jfif",
            price: 1400.00,
            category: "tsharaqm"
        }
    ]
    
};

// دالة لإنشاء بطاقة طبق
function createMenuItem(item) {
    return `
        <div class="menu-item" data-category="${item.category}">
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-content">
                <div class="item-header">
                    <h3 class="item-name">${item.name}</h3>
                    <span class="item-price">${item.price.toFixed(3)} د.ج</span>
                </div>
            </div>
        </div>
    `;
}

// دالة لعرض الأطباق حسب القسم
function displayMenuItems(category = 'all') {
    // الحصول على جميع عناصر الشبكة
    const mainGrid = document.querySelector('#main .menu-grid');
    const lesRussesGrid = document.querySelector('#lesRusses .menu-grid');
    const qatifaGrid = document.querySelector('#qatifa .menu-grid');
    const cigareGrid = document.querySelector('#cigare .menu-grid');
    const coquillageGrid = document.querySelector('#coquillage .menu-grid');
    const k3ik3atGrid = document.querySelector('#k3ik3at .menu-grid');
    const bristigeGrid = document.querySelector('#bristige .menu-grid');
    const tartulatGrid = document.querySelector('#tartulat .menu-grid');
    const nafasGrid = document.querySelector('#nafas .menu-grid');
    const ghribiaGrid = document.querySelector('#ghribia .menu-grid');
    const mchawekGrid = document.querySelector('#mchawek .menu-grid');
    const tsharaq3Grid = document.querySelector('#tsharaq3 .menu-grid');
    const tsharaqmGrid = document.querySelector('#tsharaqm .menu-grid');

    // تفريغ الشبكات
    mainGrid.innerHTML = '';
    lesRussesGrid.innerHTML = '';
    qatifaGrid.innerHTML = '';
    cigareGrid.innerHTML = '';
    coquillageGrid.innerHTML = '';
    k3ik3atGrid.innerHTML = '';
    bristigeGrid.innerHTML = '';
    tartulatGrid.innerHTML = '';
    nafasGrid.innerHTML = '';
    ghribiaGrid.innerHTML = '';
    mchawekGrid.innerHTML = '';
    tsharaq3Grid.innerHTML = '';
    tsharaqmGrid.innerHTML = '';

    // عرض الأطباق حسب التصنيف المحدد
    if (category === 'all' || category === 'main') {
        menuItems.main.forEach(item => {
            mainGrid.innerHTML += createMenuItem(item);
        });
    }
    
    if (category === 'all' || category === 'lesRusses') {
        menuItems.lesRusses.forEach(item => {
           lesRussesGrid.innerHTML += createMenuItem(item);
        });
    }
    
    if (category === 'all' || category === 'qatifa') {
        menuItems.qatifa.forEach(item => {
            qatifaGrid.innerHTML += createMenuItem(item);
        });
    }
    
    if (category === 'all' || category === 'cigare') {
        menuItems.cigare.forEach(item => {
            cigareGrid.innerHTML += createMenuItem(item);
        });
    }

    if (category === 'all' || category === 'coquillage') {
        menuItems.coquillage.forEach(item => {
            coquillageGrid.innerHTML += createMenuItem(item);
        });
    }

    if (category === 'all' || category === 'k3ik3at') {
        menuItems.k3ik3at.forEach(item => {
            k3ik3atGrid.innerHTML += createMenuItem(item);
        });
    }

    if (category === 'all' || category === 'bristige') {
        menuItems.bristige.forEach(item => {
            bristigeGrid.innerHTML += createMenuItem(item);
        });
    }

    if (category === 'all' || category === 'tartulat') {
        menuItems.tartulat.forEach(item => {
            tartulatGrid.innerHTML += createMenuItem(item);
        });
    }

    if (category === 'all' || category === 'nafas') {
        menuItems.nafas.forEach(item => {
            nafasGrid.innerHTML += createMenuItem(item);
        });
    }

    if (category === 'all' || category === 'ghribia') {
        menuItems.ghribia.forEach(item => {
            ghribiaGrid.innerHTML += createMenuItem(item);
        });
    }

    if (category === 'all' || category === 'mchawek') {
        menuItems.mchawek.forEach(item => {
            mchawekGrid.innerHTML += createMenuItem(item);
        });
    }

     if (category === 'all' || category === 'tsharaq3') {
        menuItems.tsharaq3.forEach(item => {
            tsharaq3Grid.innerHTML += createMenuItem(item);
        });
    }

     if (category === 'all' || category === 'tsharaqm') {
        menuItems.tsharaqm.forEach(item => {
            tsharaqmGrid.innerHTML += createMenuItem(item);
        });
    }

    // إذا كان التصنيف محدداً، نعرض فقط القسم المطلوب
    if (category !== 'all') {
        const sections = document.querySelectorAll('.menu-section');
        sections.forEach(section => {
            if (section.id !== `${category}`) {
                section.style.display = 'none';
            } else {
                section.style.display = 'block';
            }
        });
    } else {
        // إذا كان "الكل"، نعرض جميع الأقسام
        const sections = document.querySelectorAll('.menu-section');
        sections.forEach(section => {
            section.style.display = 'block';
        });
    }
}

// دالة لإعداد أزرار التصنيف
function setupCategoryButtons() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // إزالة النشاط من جميع الأزرار
            categoryButtons.forEach(btn => {
                btn.classList.remove('active');
            });
            
            // إضافة النشاط للزر المحدد
            this.classList.add('active');
            
            // الحصول على التصنيف المحدد
            const category = this.getAttribute('data-category');
            
            // عرض الأطباق حسب التصنيف
            displayMenuItems(category);
            
            // التمرير لأعلى الصفحة عند تغيير التصنيف
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
}

// تهيئة الموقع عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // عرض جميع الأطباق في البداية
    displayMenuItems('all');
    
    // إعداد أزرار التصنيف
    setupCategoryButtons();
    
    // إضافة تأثير عند تمرير الماوس على الأطباق
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest('.menu-item')) {
            const item = e.target.closest('.menu-item');
            item.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        }
    });
    
    // تحسين تجربة الهاتف: إضافة تأثير النقر على الأطباق
    document.addEventListener('touchstart', function(e) {
        if (e.target.closest('.menu-item')) {
            const item = e.target.closest('.menu-item');
            item.style.transform = 'scale(0.98)';
        }
    }, {passive: true});
    
    document.addEventListener('touchend', function(e) {
        if (e.target.closest('.menu-item')) {
            const item = e.target.closest('.menu-item');
            item.style.transform = 'scale(1)';
        }
    }, {passive: true});
    
    console.log('تم تحميل مينيـو المطعم بنجاح!');
});