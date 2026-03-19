/**
 * Main JS for Cute Font Store
 * Handles:
 * 1. Live Font Previewer
 * 2. Sticky Navbar & Mobile Menu (Mock)
 * 3. Smooth Scroll
 * 4. Simple Cart Count (Mock)
 */

// Thai to English font name mapping for matching products with fonts
const thaiToEnglishFontMap = {
    'เป็ดน้อย': 'TKPetnoi',
    'กอหญ้า': 'DSlandokmai',
    'กู๊ดเดย์': 'DSGoodday',
    'ก๋วยเตี๋ยว': 'DSkhaoklong',
    'ขนมตาล': 'DSKhanomtan',
    'คามิน': 'TKKamin',
    'ชาร์ลอตต์': 'DScharlotte',
    'นิวเยียร์': 'DSNewyear',
    'บลูวาฬ': 'TKBluewhale',
    'พาสต้า': 'DSPasta',
    'มะพร้าว': 'TKMaphrao',
    'ม้าเต่อ': 'DSMotor',
    'ลานดอกไม้': 'DSlandokmai',
    'ลูกพีช': 'DSLookpeach',
    'สีชอล์ค': 'DSOilpastel',
    'หนังสือ': 'DSNangsue',
    'อินเตอร์': 'DSInter',
    'เชียงใหม่': 'DSChaingmai',
    'แคลคูลัส': 'DSCalculus',
    'ไข่หวาน': 'DSKhaiwan',
    'ดีเอส': 'DS',
    'ฟอนต์': '',
    ' ': '',
    'ก๋วยจั๊บ': 'DSkhaoklong',
    'ข้าวเหนียว': 'DSKluai-thot',
    'ข้าวซอย': 'TKKhaosoi',
    'ข้าวผัด': 'TKKhaopad',
    'กล้วยทอด': 'DSKluai-thot',
    'กาพย์': 'DSKaphrao',
    'กานesh': 'DSGanesh',
    'ช็อกโกแลต': 'DSchocomilk',
    'ชีสเค้ก': 'DSCheescake',
    'ซันเดย์': 'DSSunday',
    'ดาว': 'DSdiana',
    'ตะกั่ว': 'DSThunder',
    'ทุเรียน': 'DSMonThong',
    'ธันเดอร์': 'DSThunder',
    'นางฟ้า': 'DSManow',
    'บะหมี่': 'DSmajor',
    'ปลา': 'DSPasta',
    'พิซซ่า': 'DSPhukhao',
    'พีช': 'DSLookpeach',
    'ฟองนม': 'DSfongnom',
    'มัสตาร์ด': 'DSMustard',
    'มังกร': 'TKDragon',
    'ยาง': 'DSMueangjeen',
    'รถเมล์': 'DSMotor',
    'รถไฟ': 'DSMotor',
    'ลม': 'DSlandokmai',
    'วาเลนไทน์': 'DSValentine',
    'วิทย์': 'DSWednesday',
    'สกาย': 'DSSpacebar',
    'สตาร์': 'DSStar',
    'สตอเบอร์รี่': 'DSStar',
    'สุภาพ': 'DSScalar',
    'หนุมาน': 'DSManwan',
    'หิมาลัย': 'DSHawkins',
    'ออมเล็ต': 'DSOilpastel',
    'ฮงก': 'RGHongkong',
    'วิกตอเรีย': 'RGVictoria'
};

// Function to translate Thai font name to English font name
function translateThaiToEnglishFont(thaiName) {
    let englishName = thaiName;

    // Remove 'ฟอนต์' prefix
    englishName = englishName.replace(/ฟอนต์/g, '').trim();

    // Try to find matching Thai keywords and convert to English font name
    for (const [thai, english] of Object.entries(thaiToEnglishFontMap)) {
        if (thaiName.includes(thai) && thai !== ' ' && thai !== 'ฟอนต์' && thai !== 'ดีเอส') {
            if (english && (english.startsWith('DS') || english.startsWith('TK') || english.startsWith('RG'))) {
                return english;
            }
        }
    }

    // Extract Thai characters and try to match
    const thaiMatch = thaiName.match(/[\u0E00-\u0E7F]+/);
    if (thaiMatch) {
        const thaiText = thaiMatch[0].trim();
        for (const [thai, english] of Object.entries(thaiToEnglishFontMap)) {
            if (thaiText.includes(thai) && english && (english.startsWith('DS') || english.startsWith('TK') || english.startsWith('RG'))) {
                return english;
            }
        }
    }

    // If no match found, return the cleaned name
    return thaiName.replace(/ฟอนต์/g, '').trim();
}

// Function to find matching font in selector
function findMatchingFontInSelector(fontName, selector) {
    const options = Array.from(selector.options);
    const cleanName = fontName.replace(/ฟอนต์/g, '').trim();

    // Try exact match first (case-insensitive, whitespace-insensitive)
    let targetOption = options.find(opt =>
        opt.text.toLowerCase().replace(/\s+/g, '') === cleanName.toLowerCase().replace(/\s+/g, '')
    );

    if (targetOption) return targetOption;

    // Try match by removing 'DS' prefix from both sides
    const cleanNameNoDS = cleanName.replace(/^DS/i, '').trim();
    targetOption = options.find(opt => {
        const optTextNoDS = opt.text.replace(/^DS/i, '').trim();
        return optTextNoDS.toLowerCase().replace(/\s+/g, '') === cleanNameNoDS.toLowerCase().replace(/\s+/g, '');
    });

    if (targetOption) return targetOption;

    // Try partial match (one contains the other)
    targetOption = options.find(opt =>
        opt.text.toLowerCase().includes(cleanName.toLowerCase()) ||
        cleanName.toLowerCase().includes(opt.text.toLowerCase())
    );

    if (targetOption) return targetOption;

    // Try matching by removing 'DS' prefix and partial match
    const nameWithoutDS = cleanName.replace(/^DS/i, '');
    targetOption = options.find(opt => {
        const optWithoutDS = opt.text.replace(/^DS/i, '');
        return optWithoutDS.toLowerCase().includes(nameWithoutDS.toLowerCase()) ||
               nameWithoutDS.toLowerCase().includes(optWithoutDS.toLowerCase());
    });

    if (targetOption) return targetOption;

    // Try translated Thai name
    const translatedName = translateThaiToEnglishFont(fontName);
    if (translatedName !== fontName && translatedName) {
        // Try exact match with translated name
        targetOption = options.find(opt =>
            opt.value.includes(translatedName) ||
            opt.text.toLowerCase().includes(translatedName.toLowerCase())
        );
        if (targetOption) return targetOption;

        // Try partial match with translated name
        const translatedNoDS = translatedName.replace(/^DS/i, '');
        targetOption = options.find(opt => {
            const optWithoutDS = opt.text.replace(/^DS/i, '');
            return optWithoutDS.toLowerCase().includes(translatedNoDS.toLowerCase()) ||
                   translatedNoDS.toLowerCase().includes(optWithoutDS.toLowerCase());
        });
        if (targetOption) return targetOption;
    }

    // Try matching by extracting English words from Thai name
    const englishWords = fontName.match(/[a-zA-Z]+/g);
    if (englishWords) {
        for (const word of englishWords) {
            targetOption = options.find(opt =>
                opt.text.toLowerCase().includes(word.toLowerCase())
            );
            if (targetOption) return targetOption;
        }
    }

    return null;
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Live Font Preview Tool
    const previewInput = document.getElementById('preview-input');
    const fontSelector = document.getElementById('font-selector');
    const sizeSlider = document.getElementById('size-slider');
    const sizeLabel = document.getElementById('size-label');

    if (previewInput) {
        // Initial setup
        previewInput.style.fontFamily = fontSelector.value;
        previewInput.style.fontSize = sizeSlider.value + 'px';

        // Listen for input changes
        previewInput.addEventListener('input', (e) => {
            if (e.target.value === '') {
                e.target.style.fontSize = '48px'; // Reset if empty
            }
        });

        // Listen for font changes
        fontSelector.addEventListener('change', () => {
            previewInput.style.fontFamily = fontSelector.value;
        });

        // Listen for size changes
        sizeSlider.addEventListener('input', () => {
            previewInput.style.fontSize = sizeSlider.value + 'px';
            sizeLabel.textContent = sizeSlider.value + 'px';
        });
    }

    // 2. Simple Cart Interaction (Mock)
    const cartBadge = document.querySelector('.badge');
    const addToCartBtns = document.querySelectorAll('.btn-primary');

    let cartCount = 0;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (e.target.textContent.includes('Add to Cart')) {
                e.preventDefault();
                cartCount++;
                cartBadge.textContent = cartCount;
                
                // Simple Feedback Animation
                btn.style.backgroundColor = '#4CAF50';
                btn.textContent = 'Added! ✓';
                
                setTimeout(() => {
                    btn.style.backgroundColor = '';
                    btn.textContent = 'Add to Cart';
                }, 1500);
            }
        });
    });

    // 3. Navbar Styles on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = 'var(--shadow-md)';
            navbar.style.padding = '0';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '5px 0';
        }
    });

    // 4. Try Preview Button (Scroll to tool with smart font matching)
    const previewTriggers = document.querySelectorAll('.preview-trigger');
    previewTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const fontName = trigger.closest('.font-card').getAttribute('data-font');
            const previewSection = document.querySelector('.live-preview-section');

            // Set input text to font name
            if (previewInput) {
                previewInput.value = fontName;
            }

            // Find and select matching font in dropdown
            if (fontSelector) {
                const targetOption = findMatchingFontInSelector(fontName, fontSelector);
                
                if (targetOption) {
                    fontSelector.value = targetOption.value;
                    if (previewInput) {
                        previewInput.style.fontFamily = targetOption.value;
                    }
                } else {
                    // Try to apply font directly using translated name
                    const translatedName = translateThaiToEnglishFont(fontName);
                    const translatedOption = Array.from(fontSelector.options).find(opt => 
                        opt.value.includes(translatedName)
                    );
                    
                    if (translatedOption) {
                        fontSelector.value = translatedOption.value;
                        if (previewInput) {
                            previewInput.style.fontFamily = translatedOption.value;
                        }
                    }
                }
            }

            previewSection.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // 5. Hero Animation Trigger (Simple entrance)
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.style.opacity = '0';
        heroImage.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            heroImage.style.transition = 'all 1s ease-out';
            heroImage.style.opacity = '1';
            heroImage.style.transform = 'translateY(0)';
        }, 100);
    }
    // 6. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            const isVisible = navLinks.style.display === 'flex';
            if (isVisible) {
                navLinks.style.display = 'none';
                mobileToggle.textContent = '☰';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '80px';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'white';
                navLinks.style.padding = '2rem';
                navLinks.style.boxShadow = 'var(--shadow-md)';
                mobileToggle.textContent = '✕';
            }
        });
    }
    
    // 7. Product Detail Modal Logic
    const modal = document.getElementById('product-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalPreviewAreas = document.querySelectorAll('#modal-font-preview');
    const closeBtn = document.querySelector('.modal-close');
    const backdrop = document.querySelector('.modal-backdrop');

    // Close functions for modal
    const closeModal = () => {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // 8. Dynamic Font Loading (193 Font Support)
    const fontGrid = document.getElementById('font-grid');
    const loadMoreBtn = document.getElementById('load-more-btn');
    const fontStats = document.getElementById('font-stats');
    
    // Updated unique images from the /Font DS folder
    const allAvailableImages = [
        'Font DS/ ฟอนต์ เป็ดน้อย.jpg',
        'Font DS/ฟอนต์ กอหญ้า.jpg',
        'Font DS/ฟอนต์ กู๊ดเดย์.jpg',
        'Font DS/ฟอนต์ ก๋วยเตี๋ยว.jpg',
        'Font DS/ฟอนต์ ขนมตาล.jpg',
        'Font DS/ฟอนต์ คามิน.jpg',
        'Font DS/ฟอนต์ ชาร์ลอตต์.jpg',
        'Font DS/ฟอนต์ นิวเยียร์.jpg',
        'Font DS/ฟอนต์ บลูวาฬ.jpg',
        'Font DS/ฟอนต์ พาสต้า.png',
        'Font DS/ฟอนต์ มะพร้าว.jpg',
        'Font DS/ฟอนต์ ม้าเต่อ.jpg',
        'Font DS/ฟอนต์ ลานดอกไม้.jpg',
        'Font DS/ฟอนต์ ลูกพีช.jpg',
        'Font DS/ฟอนต์ สีชอล์ค.jpg',
        'Font DS/ฟอนต์ หนังสือ.jpg',
        'Font DS/ฟอนต์ อินเตอร์.jpg',
        'Font DS/ฟอนต์ เชียงใหม่.jpg',
        'Font DS/ฟอนต์ แคลคูลัส.jpg',
        'Font DS/ฟอนต์ ไข่หวาน.jpg'
    ];
    
    // Generate unique font objects based on allAvailableImages
    const totalFonts = allAvailableImages.length;
    const allFonts = [];
    
    allAvailableImages.forEach((img, index) => {
        // Get name from the filename
        const filename = img.split('/').pop();
        const fontName = filename.substring(0, filename.lastIndexOf('.')).trim();
        
        // Use a flat price for all fonts
        const price = '149฿';
        
        allFonts.push({
            id: index + 1,
            name: fontName,
            price: price,
            img: img,
            bgColor: ['#FDF4E3', '#F7EDE2', '#fff8e6', '#efefef', '#f7f1ff'][index % 5]
        });
    });

    let itemsShown = 0;
    const itemsPerBatch = 30;

    function renderBatch() {
        const nextBatch = allFonts.slice(itemsShown, itemsShown + itemsPerBatch);
        
        nextBatch.forEach(font => {
            const card = document.createElement('div');
            card.className = 'font-card';
            card.setAttribute('data-font', font.name);
            card.style.cursor = 'pointer';
            
            const previewContent = font.img 
                ? `<img src="${font.img}" alt="${font.name}">`
                : `<span class="preview-text" style="font-family: 'DSMendel', sans-serif;">${font.name}</span>`;

            card.innerHTML = `
                <div class="font-preview" style="background-color: ${font.bgColor};">
                    ${previewContent}
                </div>
                <div class="font-info">
                    <h3>${font.name}</h3>
                    <p class="price">${font.price}</p>
                    <div class="card-actions">
                        <button class="btn btn-sm btn-outline preview-trigger">🔍 Try Preview</button>
                        <button class="btn btn-sm btn-primary buy-trigger">🛒 Buy Now</button>
                    </div>
                </div>
            `;
            
            // Add click event for modal popup
            card.addEventListener('click', (e) => {
                if (e.target.classList.contains('preview-trigger')) return;
                
                modalTitle.textContent = font.name;
                modalPrice.textContent = font.price;
                modalPreviewAreas.forEach(area => {
                    area.innerHTML = card.querySelector('.font-preview').innerHTML;
                });
                
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });

            // Add click event for "Try Preview" trigger
            const trig = card.querySelector('.preview-trigger');
            trig.addEventListener('click', (e) => {
                e.stopPropagation(); // Don't open modal
                const previewSection = document.querySelector('.live-preview-section');
                const pInput = document.getElementById('preview-input');
                const fSelector = document.getElementById('font-selector');

                if (pInput && fSelector) {
                    // Set input text to font name
                    pInput.value = font.name;

                    // Try to find matching option in selector using smart matching
                    const targetOption = findMatchingFontInSelector(font.name, fSelector);
                    
                    if (targetOption) {
                        fSelector.value = targetOption.value;
                        pInput.style.fontFamily = targetOption.value;
                    } else {
                        // Try translated name
                        const translatedName = translateThaiToEnglishFont(font.name);
                        const translatedOption = Array.from(fSelector.options).find(opt => 
                            opt.value.includes(translatedName) ||
                            opt.text.toLowerCase().includes(translatedName.toLowerCase())
                        );
                        
                        if (translatedOption) {
                            fSelector.value = translatedOption.value;
                            pInput.style.fontFamily = translatedOption.value;
                        } else {
                            // Fallback to default font
                            pInput.style.fontFamily = "'DSMendel', sans-serif";
                        }
                    }
                }

                previewSection.scrollIntoView({ behavior: 'smooth' });
            });

            fontGrid.appendChild(card);
        });

        itemsShown += nextBatch.length;
        fontStats.textContent = `แสดง ${itemsShown} จาก ${totalFonts} ฟอนต์`;
        
        if (itemsShown >= totalFonts) {
            loadMoreBtn.style.display = 'none';
        }
    }

    if (fontGrid && loadMoreBtn) {
        renderBatch(); // Load initial batch (30 products)
        loadMoreBtn.addEventListener('click', renderBatch);
    }
});
