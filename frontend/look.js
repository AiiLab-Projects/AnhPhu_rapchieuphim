(function () {
    const HEX = /^#[0-9a-fA-F]{6}$/;

    const SHIRT_COLORS = ['#ef4444', '#f97316', '#f59e0b', '#10b981', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f8fafc', '#111827', '#84cc16', '#a16207'];

    // Bộ đồ lấy từ gói Blocky Characters của Kenney (CC0).
    const OUTFITS = [
        ['a', 'Thợ thủ công'], ['b', 'Áo khoác đỏ'], ['c', 'Áo phông xanh'], ['d', 'Hình nhân vàng'],
        ['e', 'Áo tím'], ['f', 'Áo thun ngọc'], ['g', 'Robot đỏ'], ['h', 'Robot tím'],
        ['i', 'Ông lão'], ['j', 'Cảnh sát'], ['k', 'Tiều phu'], ['l', 'Zombie'],
        ['m', 'Thợ săn'], ['n', 'Kimono'], ['o', 'Chằn xanh'], ['p', 'Hải tặc'],
        ['q', 'Vest đen'], ['r', 'Ninja']
    ];
    const SKIN_OPTIONS = OUTFITS.map(([id, label]) => ({
        id,
        label,
        img: 'assets/kenney-blocky/previews/character-' + id + '.png'
    }));
    const DEFAULT_SKINS = ['b', 'k', 'a', 'm', 'f', 'j', 'e', 'n'];
    const DEFAULT_COLORS = ['#ef4444', '#f97316', '#f59e0b', '#10b981', '#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899'];

    const TABS = [
        {
            id: 'outfit', label: '🧍 Bộ đồ', groups: [
                { type: 'outfit', label: 'Chọn nguyên bộ (18 kiểu)', options: SKIN_OPTIONS },
                { type: 'color', key: 'color', label: 'Màu chủ đạo (mũ, bóng bay, tên)', colors: SHIRT_COLORS }
            ]
        },
        {
            id: 'mix', label: '🧩 Phối đồ', groups: [
                { type: 'choice', key: 'headSkin', label: 'Đầu & khuôn mặt', options: SKIN_OPTIONS },
                { type: 'choice', key: 'bodySkin', label: 'Áo & tay áo', options: SKIN_OPTIONS },
                { type: 'choice', key: 'legSkin', label: 'Quần & giày', options: SKIN_OPTIONS }
            ]
        },
        {
            id: 'head', label: '🎩 Mũ', groups: [
                {
                    type: 'choice', key: 'hat', label: 'Mũ / Phụ kiện đầu', options: [
                        { id: 'none', emoji: '🙂', label: 'Không đội' },
                        { id: 'cap', emoji: '🧢', label: 'Mũ lưỡi trai' },
                        { id: 'beanie', emoji: '🧶', label: 'Mũ len' },
                        { id: 'cowboy', emoji: '🤠', label: 'Mũ cao bồi' },
                        { id: 'tophat', emoji: '🎩', label: 'Mũ chóp' },
                        { id: 'crown', emoji: '👑', label: 'Vương miện' },
                        { id: 'nonla', emoji: '👒', label: 'Nón lá' },
                        { id: 'catears', emoji: '🐱', label: 'Tai mèo' },
                        { id: 'bunny', emoji: '🐰', label: 'Tai thỏ' },
                        { id: 'headphones', emoji: '🎧', label: 'Tai nghe' },
                        { id: 'santa', emoji: '🎅', label: 'Mũ Noel' }
                    ]
                }
            ]
        },
        {
            id: 'face', label: '🕶 Kính & Mặt', groups: [
                {
                    type: 'choice', key: 'face', label: 'Kính / Phụ kiện mặt', options: [
                        { id: '3d', emoji: '🎬', label: 'Kính 3D' },
                        { id: 'none', emoji: '🙂', label: 'Không đeo' },
                        { id: 'sun', emoji: '🕶', label: 'Kính râm' },
                        { id: 'round', emoji: '👓', label: 'Kính tròn' },
                        { id: 'mask', emoji: '😷', label: 'Khẩu trang' },
                        { id: 'moustache', emoji: '🥸', label: 'Ria mép' }
                    ]
                }
            ]
        },
        {
            id: 'hand', label: '🍿 Dụng cụ', groups: [
                {
                    type: 'choice', key: 'hand', label: 'Cầm trên tay', options: [
                        { id: 'none', emoji: '✋', label: 'Không cầm' },
                        { id: 'popcorn', emoji: '🍿', label: 'Bắp rang bơ' },
                        { id: 'soda', emoji: '🥤', label: 'Nước ngọt' },
                        { id: 'lightstick', emoji: '🔦', label: 'Gậy phát sáng' },
                        { id: 'camera', emoji: '📷', label: 'Máy ảnh' },
                        { id: 'balloon', emoji: '🎈', label: 'Bóng bay' },
                        { id: 'megaphone', emoji: '📣', label: 'Loa cổ vũ' },
                        { id: 'umbrella', emoji: '☂️', label: 'Ô dù' },
                        { id: 'clapper', emoji: '🎬', label: 'Bảng clapper' }
                    ]
                }
            ]
        },
        {
            id: 'back', label: '🎒 Sau lưng', groups: [
                {
                    type: 'choice', key: 'back', label: 'Đồ đeo sau lưng', options: [
                        { id: 'none', emoji: '🚫', label: 'Không đeo' },
                        { id: 'backpack', emoji: '🎒', label: 'Ba lô' },
                        { id: 'cape', emoji: '🦸', label: 'Áo choàng' },
                        { id: 'wings', emoji: '🪽', label: 'Đôi cánh' }
                    ]
                }
            ]
        }
    ];

    // top / pants / skin / hairColor only matter for the fallback procedural avatar.
    const DEFAULT_LOOK = {
        top: 'tee', pants: 'long', hat: 'none', face: '3d', hand: 'none', back: 'none',
        skin: '#ffdfc4', pantsColor: '#1e293b', shoes: '#f8fafc', hairColor: '#0f172a'
    };

    const CHOICE_KEYS = ['hat', 'face', 'hand', 'back', 'headSkin', 'bodySkin', 'legSkin'];

    const IDS = {};
    TABS.forEach(tab => tab.groups.forEach(g => {
        if (g.type === 'choice') IDS[g.key] = new Set(g.options.map(o => o.id));
    }));

    function defaultSkin(color) {
        const i = DEFAULT_COLORS.indexOf(String(color).toLowerCase());
        if (i >= 0) return DEFAULT_SKINS[i];
        let sum = 0;
        for (const ch of String(color)) sum += ch.charCodeAt(0);
        return OUTFITS[sum % OUTFITS.length][0];
    }

    function normalizeLook(look) {
        const out = Object.assign({}, DEFAULT_LOOK);
        if (look && typeof look === 'object') {
            CHOICE_KEYS.forEach(k => {
                if (typeof look[k] === 'string' && IDS[k].has(look[k])) out[k] = look[k];
            });
        }
        return out;
    }

    function fillSkins(look, color) {
        const def = defaultSkin(color);
        const out = Object.assign({}, look);
        ['headSkin', 'bodySkin', 'legSkin'].forEach(k => { if (!out[k]) out[k] = def; });
        return out;
    }

    function pick(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    function randomAppearance() {
        const look = {};
        CHOICE_KEYS.forEach(k => { look[k] = pick(Array.from(IDS[k])); });
        return { color: pick(SHIRT_COLORS), look: normalizeLook(look) };
    }

    // ------------------------------------------------------------------
    // 3D builder
    // ------------------------------------------------------------------
    function mat(color, extra) {
        const m = new window.THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.65, metalness: 0.1 }, extra || {}));
        m.userData.own = true;
        return m;
    }

    function basic(color, extra) {
        const m = new window.THREE.MeshBasicMaterial(Object.assign({ color }, extra || {}));
        m.userData.own = true;
        return m;
    }

    function add(slot, geo, material, x, y, z, rx, ry, rz) {
        const mesh = new window.THREE.Mesh(geo, material);
        mesh.position.set(x || 0, y || 0, z || 0);
        mesh.rotation.set(rx || 0, ry || 0, rz || 0);
        slot.add(mesh);
        return mesh;
    }

    function clearSlot(slot) {
        for (let i = slot.children.length - 1; i >= 0; i--) {
            const child = slot.children[i];
            slot.remove(child);
            if (child.geometry) child.geometry.dispose();
            if (child.material && child.material.userData.own) child.material.dispose();
        }
    }

    function ensureSlots(avatar) {
        if (avatar.slots) return avatar.slots;
        const T = window.THREE;
        const anchors = avatar.anchors || {
            head: avatar.headGroup,
            torso: avatar.torsoGroup,
            hand: avatar.rightArmGroup
        };
        const make = parent => {
            const g = new T.Group();
            parent.add(g);
            return g;
        };
        avatar.slots = {
            top: make(anchors.torso),
            bottom: make(anchors.torso),
            back: make(anchors.torso),
            hat: make(anchors.head),
            face: make(anchors.head),
            hand: make(anchors.hand)
        };
        return avatar.slots;
    }

    function buildTop(avatar, slot, id) {
        const T = window.THREE;
        const box = (w, h, d) => new T.BoxGeometry(w, h, d);
        const shirt = avatar.shirtMat;
        const dark = new T.Color(shirt.color).multiplyScalar(0.6);

        if (id === 'hoodie') {
            add(slot, box(0.36, 0.16, 0.14), shirt, 0, 0.32, -0.13);
            add(slot, box(0.32, 0.13, 0.03), mat(dark), 0, -0.12, 0.16);
            add(slot, box(0.025, 0.12, 0.02), mat('#f8fafc'), -0.07, 0.17, 0.16);
            add(slot, box(0.025, 0.12, 0.02), mat('#f8fafc'), 0.07, 0.17, 0.16);
        } else if (id === 'suit') {
            add(slot, box(0.17, 0.42, 0.015), mat('#f8fafc'), 0, 0.09, 0.156);
            add(slot, box(0.05, 0.32, 0.02), mat(dark), -0.11, 0.1, 0.162, 0, 0, 0.35);
            add(slot, box(0.05, 0.32, 0.02), mat(dark), 0.11, 0.1, 0.162, 0, 0, -0.35);
            add(slot, box(0.07, 0.34, 0.02), mat('#b91c1c'), 0, 0.02, 0.172);
            add(slot, box(0.095, 0.06, 0.03), mat('#b91c1c'), 0, 0.22, 0.172);
        } else if (id === 'jersey') {
            add(slot, box(0.535, 0.08, 0.31), mat('#f8fafc'), 0, 0.06, 0);
            add(slot, box(0.535, 0.03, 0.31), mat('#f8fafc'), 0, -0.04, 0);
            add(slot, box(0.14, 0.2, 0.012), mat('#f8fafc'), 0, 0.02, -0.156);
            add(slot, box(0.2, 0.05, 0.2), mat('#f8fafc'), 0, 0.3, 0);
        } else if (id === 'aodai') {
            add(slot, box(0.34, 0.58, 0.03), shirt, 0, -0.6, 0.125);
            add(slot, box(0.34, 0.58, 0.03), shirt, 0, -0.6, -0.125);
            add(slot, box(0.17, 0.05, 0.04), mat('#fbbf24', { metalness: 0.6 }), 0, 0.3, 0.155);
            add(slot, box(0.02, 0.58, 0.035), mat('#fbbf24', { metalness: 0.6 }), 0, -0.6, 0.128);
        }
    }

    function buildBottom(avatar, slot, id) {
        const T = window.THREE;
        if (id === 'skirt') {
            add(slot, new T.CylinderGeometry(0.2, 0.33, 0.3, 14), avatar.pantsMat, 0, -0.42, 0);
        }
    }

    function buildHat(avatar, slot, id, look) {
        const T = window.THREE;
        const shirtHex = '#' + avatar.shirtMat.color.getHexString();
        const dome = r => new T.SphereGeometry(r, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2);

        if (id === 'cap') {
            add(slot, dome(0.245), mat(shirtHex), 0, 0.03, 0);
            add(slot, new T.BoxGeometry(0.3, 0.02, 0.17), mat(shirtHex), 0, 0.06, 0.27);
        } else if (id === 'beanie') {
            add(slot, dome(0.25), mat(shirtHex), 0, 0.03, 0);
            add(slot, new T.CylinderGeometry(0.25, 0.25, 0.07, 16), mat('#f8fafc'), 0, 0.04, 0);
            add(slot, new T.SphereGeometry(0.05, 8, 8), mat('#f8fafc'), 0, 0.27, 0);
        } else if (id === 'cowboy') {
            add(slot, new T.CylinderGeometry(0.42, 0.42, 0.02, 20), mat('#92400e'), 0, 0.13, 0);
            add(slot, new T.CylinderGeometry(0.19, 0.24, 0.18, 16), mat('#92400e'), 0, 0.23, 0);
            add(slot, new T.CylinderGeometry(0.245, 0.245, 0.04, 16), mat('#451a03'), 0, 0.16, 0);
        } else if (id === 'tophat') {
            add(slot, new T.CylinderGeometry(0.33, 0.33, 0.02, 20), mat('#111827'), 0, 0.17, 0);
            add(slot, new T.CylinderGeometry(0.2, 0.2, 0.32, 16), mat('#111827'), 0, 0.33, 0);
            add(slot, new T.CylinderGeometry(0.205, 0.205, 0.05, 16), mat('#b91c1c'), 0, 0.22, 0);
        } else if (id === 'crown') {
            const gold = mat('#fbbf24', { metalness: 0.8, roughness: 0.3 });
            add(slot, new T.CylinderGeometry(0.2, 0.2, 0.08, 16, 1, true), Object.assign(gold, { side: T.DoubleSide }), 0, 0.24, 0);
            for (let i = 0; i < 5; i++) {
                const a = (i / 5) * Math.PI * 2;
                add(slot, new T.ConeGeometry(0.04, 0.12, 6), gold, Math.sin(a) * 0.18, 0.34, Math.cos(a) * 0.18);
                add(slot, new T.SphereGeometry(0.02, 6, 6), mat('#ef4444'), Math.sin(a) * 0.2, 0.24, Math.cos(a) * 0.2);
            }
        } else if (id === 'nonla') {
            add(slot, new T.ConeGeometry(0.44, 0.26, 20), mat('#f1d9a0', { roughness: 0.9 }), 0, 0.27, 0);
            add(slot, new T.TorusGeometry(0.23, 0.012, 6, 18), mat('#dc2626'), 0, 0.14, 0, Math.PI / 2, 0, 0);
        } else if (id === 'catears') {
            const c = mat(look.hairColor);
            add(slot, new T.ConeGeometry(0.1, 0.2, 4), c, -0.14, 0.29, 0, 0, 0, 0.3);
            add(slot, new T.ConeGeometry(0.1, 0.2, 4), c, 0.14, 0.29, 0, 0, 0, -0.3);
            add(slot, new T.ConeGeometry(0.04, 0.09, 4), mat('#f9a8d4'), -0.14, 0.26, 0.03, 0, 0, 0.3);
            add(slot, new T.ConeGeometry(0.04, 0.09, 4), mat('#f9a8d4'), 0.14, 0.26, 0.03, 0, 0, -0.3);
        } else if (id === 'bunny') {
            const c = mat('#f8fafc');
            add(slot, new T.CylinderGeometry(0.04, 0.05, 0.36, 8), c, -0.09, 0.4, 0, 0, 0, 0.15);
            add(slot, new T.CylinderGeometry(0.04, 0.05, 0.36, 8), c, 0.09, 0.4, 0, 0, 0, -0.15);
            add(slot, new T.CylinderGeometry(0.02, 0.03, 0.26, 8), mat('#f9a8d4'), -0.09, 0.4, 0.035, 0, 0, 0.15);
            add(slot, new T.CylinderGeometry(0.02, 0.03, 0.26, 8), mat('#f9a8d4'), 0.09, 0.4, 0.035, 0, 0, -0.15);
        } else if (id === 'headphones') {
            const dark = mat('#111827');
            add(slot, new T.TorusGeometry(0.245, 0.02, 8, 18, Math.PI), dark, 0, 0, 0);
            add(slot, new T.CylinderGeometry(0.075, 0.075, 0.06, 14), mat('#ef4444'), -0.245, 0, 0, 0, 0, Math.PI / 2);
            add(slot, new T.CylinderGeometry(0.075, 0.075, 0.06, 14), mat('#ef4444'), 0.245, 0, 0, 0, 0, Math.PI / 2);
        } else if (id === 'santa') {
            add(slot, new T.ConeGeometry(0.23, 0.36, 14), mat('#dc2626'), 0, 0.29, -0.05, -0.35, 0, 0);
            add(slot, new T.CylinderGeometry(0.245, 0.245, 0.06, 16), mat('#f8fafc'), 0, 0.13, 0);
            add(slot, new T.SphereGeometry(0.05, 8, 8), mat('#f8fafc'), 0, 0.44, -0.17);
        }
    }

    function buildFace(slot, id) {
        const T = window.THREE;
        const box = (w, h, d) => new T.BoxGeometry(w, h, d);
        if (id === '3d') {
            add(slot, box(0.36, 0.08, 0.04), basic('#111111'), 0, 0.03, 0.21);
            add(slot, box(0.12, 0.07, 0.02), basic('#ef4444', { transparent: true, opacity: 0.85 }), -0.09, 0.03, 0.23);
            add(slot, box(0.12, 0.07, 0.02), basic('#06b6d4', { transparent: true, opacity: 0.85 }), 0.09, 0.03, 0.23);
        } else if (id === 'sun') {
            const lens = basic('#050505');
            add(slot, box(0.14, 0.085, 0.025), lens, -0.09, 0.03, 0.225);
            add(slot, box(0.14, 0.085, 0.025), lens, 0.09, 0.03, 0.225);
            add(slot, box(0.06, 0.02, 0.025), lens, 0, 0.05, 0.225);
            add(slot, box(0.38, 0.015, 0.03), lens, 0, 0.065, 0.215);
        } else if (id === 'round') {
            const gold = mat('#fbbf24', { metalness: 0.8, roughness: 0.3 });
            add(slot, new T.TorusGeometry(0.065, 0.009, 8, 18), gold, -0.095, 0.03, 0.225);
            add(slot, new T.TorusGeometry(0.065, 0.009, 8, 18), gold, 0.095, 0.03, 0.225);
            add(slot, box(0.04, 0.012, 0.012), gold, 0, 0.04, 0.228);
            add(slot, new T.CircleGeometry(0.062, 14), basic('#bae6fd', { transparent: true, opacity: 0.35, side: T.DoubleSide }), -0.095, 0.03, 0.224);
            add(slot, new T.CircleGeometry(0.062, 14), basic('#bae6fd', { transparent: true, opacity: 0.35, side: T.DoubleSide }), 0.095, 0.03, 0.224);
        } else if (id === 'mask') {
            add(slot, box(0.34, 0.15, 0.06), mat('#bae6fd'), 0, -0.1, 0.19);
            add(slot, box(0.35, 0.012, 0.062), mat('#7dd3fc'), 0, -0.04, 0.19);
        } else if (id === 'moustache') {
            const c = mat('#1f2937');
            add(slot, box(0.14, 0.035, 0.04), c, 0, -0.06, 0.215);
            add(slot, box(0.07, 0.03, 0.035), c, -0.085, -0.075, 0.2, 0, 0, 0.5);
            add(slot, box(0.07, 0.03, 0.035), c, 0.085, -0.075, 0.2, 0, 0, -0.5);
        }
    }

    function buildHand(avatar, slot, id) {
        const T = window.THREE;
        const shirtHex = '#' + avatar.shirtMat.color.getHexString();
        if (id === 'popcorn') {
            add(slot, new T.CylinderGeometry(0.1, 0.07, 0.17, 10), mat('#dc2626'), 0, -0.5, 0.13);
            add(slot, new T.CylinderGeometry(0.1005, 0.0705, 0.04, 10), mat('#f8fafc'), 0, -0.5, 0.13);
            const corn = mat('#fde047', { roughness: 0.9 });
            [[-0.05, 0.02], [0.04, 0.04], [0, -0.03], [0.06, -0.03], [-0.06, -0.02], [0, 0.06]].forEach(([dx, dz], i) => {
                add(slot, new T.SphereGeometry(0.045, 6, 6), corn, dx, -0.39 + (i % 2) * 0.02, 0.13 + dz);
            });
        } else if (id === 'soda') {
            add(slot, new T.CylinderGeometry(0.055, 0.045, 0.17, 10), mat('#f8fafc'), 0, -0.5, 0.11);
            add(slot, new T.CylinderGeometry(0.057, 0.047, 0.06, 10), mat('#dc2626'), 0, -0.5, 0.11);
            add(slot, new T.CylinderGeometry(0.06, 0.06, 0.02, 10), mat('#111827'), 0, -0.405, 0.11);
            add(slot, new T.CylinderGeometry(0.008, 0.008, 0.14, 6), mat('#ef4444'), 0.015, -0.36, 0.11, 0, 0, -0.2);
        } else if (id === 'lightstick') {
            add(slot, new T.CylinderGeometry(0.03, 0.03, 0.42, 8), basic('#fde047'), 0, -0.33, 0.1);
            add(slot, new T.CylinderGeometry(0.034, 0.034, 0.1, 8), mat('#111827'), 0, -0.55, 0.1);
        } else if (id === 'camera') {
            add(slot, new T.BoxGeometry(0.17, 0.1, 0.08), mat('#1f2937'), 0, -0.5, 0.12);
            add(slot, new T.CylinderGeometry(0.036, 0.042, 0.06, 12), mat('#0f172a'), 0, -0.5, 0.18, Math.PI / 2, 0, 0);
            add(slot, new T.BoxGeometry(0.04, 0.025, 0.02), basic('#f8fafc'), 0.055, -0.44, 0.13);
        } else if (id === 'balloon') {
            const b = add(slot, new T.SphereGeometry(0.17, 14, 12), mat(shirtHex, { roughness: 0.3 }), 0, 0.5, 0.06);
            b.scale.y = 1.2;
            add(slot, new T.CylinderGeometry(0.004, 0.004, 0.86, 4), basic('#f8fafc'), 0, 0.03, 0.06);
        } else if (id === 'megaphone') {
            add(slot, new T.ConeGeometry(0.12, 0.26, 14), mat('#f59e0b', { side: T.DoubleSide }), 0, -0.5, 0.2, -Math.PI / 2, 0, 0);
            add(slot, new T.BoxGeometry(0.04, 0.1, 0.04), mat('#111827'), 0, -0.55, 0.1);
        } else if (id === 'umbrella') {
            add(slot, new T.CylinderGeometry(0.012, 0.012, 0.75, 6), mat('#78350f'), 0, -0.12, 0.06);
            add(slot, new T.ConeGeometry(0.42, 0.24, 18, 1, true), mat('#ef4444', { side: T.DoubleSide }), 0, 0.3, 0.06);
        } else if (id === 'clapper') {
            add(slot, new T.BoxGeometry(0.22, 0.15, 0.02), mat('#111827'), 0, -0.5, 0.14);
            add(slot, new T.BoxGeometry(0.22, 0.04, 0.025), mat('#f8fafc'), 0, -0.4, 0.14, 0.35, 0, 0);
            for (let i = 0; i < 3; i++) {
                add(slot, new T.BoxGeometry(0.03, 0.04, 0.027), mat('#111827'), -0.07 + i * 0.07, -0.4, 0.14, 0.35, 0, 0);
            }
        }
    }

    function buildBack(slot, id) {
        const T = window.THREE;
        const box = (w, h, d) => new T.BoxGeometry(w, h, d);
        if (id === 'backpack') {
            add(slot, box(0.38, 0.46, 0.16), mat('#f97316'), 0, 0, -0.24);
            add(slot, box(0.28, 0.18, 0.06), mat('#c2410c'), 0, -0.1, -0.34);
            add(slot, box(0.05, 0.42, 0.02), mat('#7c2d12'), -0.14, 0.02, 0.158);
            add(slot, box(0.05, 0.42, 0.02), mat('#7c2d12'), 0.14, 0.02, 0.158);
        } else if (id === 'cape') {
            add(slot, box(0.5, 0.95, 0.03), mat('#991b1b', { roughness: 0.8 }), 0, -0.22, -0.185, 0.08, 0, 0);
            add(slot, box(0.4, 0.06, 0.1), mat('#fbbf24', { metalness: 0.5 }), 0, 0.3, -0.1);
        } else if (id === 'wings') {
            const w = mat('#f8fafc', { emissive: '#bfdbfe', emissiveIntensity: 0.25, roughness: 0.5 });
            [-1, 1].forEach(s => {
                add(slot, box(0.36, 0.55, 0.03), w, s * 0.3, 0.18, -0.2, 0, s * 0.5, s * -0.35);
                add(slot, box(0.28, 0.4, 0.03), w, s * 0.34, -0.14, -0.2, 0, s * 0.5, s * -0.2);
            });
        }
    }

    function applyLook(avatar) {
        const look = avatar.look || DEFAULT_LOOK;
        const slots = ensureSlots(avatar);
        Object.keys(slots).forEach(k => clearSlot(slots[k]));

        if (avatar.kenney) {
            avatar.applySkins(look);
        } else {
            avatar.skinMat.color.set(look.skin);
            avatar.pantsMat.color.set(look.pantsColor);
            avatar.shoeMat.color.set(look.shoes);
            avatar.hairMat.color.set(look.hairColor);

            const armMat = look.top === 'tank' ? avatar.skinMat : avatar.shirtMat;
            avatar.leftArmMesh.material = armMat;
            avatar.rightArmMesh.material = armMat;

            const legs = [[avatar.leftLegMesh, avatar.leftLegSkin], [avatar.rightLegMesh, avatar.rightLegSkin]];
            legs.forEach(([leg, skin]) => {
                if (look.pants === 'long') {
                    leg.scale.y = 1;
                    leg.position.y = -0.28;
                    leg.material = avatar.pantsMat;
                    skin.visible = false;
                } else {
                    leg.scale.y = 0.5;
                    leg.position.y = -0.135;
                    leg.material = look.pants === 'shorts' ? avatar.pantsMat : avatar.skinMat;
                    skin.visible = true;
                }
            });

            const coveringHats = ['cap', 'beanie', 'cowboy', 'tophat', 'nonla', 'santa'];
            avatar.capMesh.visible = !coveringHats.includes(look.hat);
        }

        if (!avatar.kenney) {
            buildTop(avatar, slots.top, look.top);
            buildBottom(avatar, slots.bottom, look.pants);
        }
        buildHat(avatar, slots.hat, look.hat, look);
        buildFace(slots.face, look.face);
        buildHand(avatar, slots.hand, look.hand);
        buildBack(slots.back, look.back);
    }

    window.AvatarLook = {
        TABS,
        DEFAULT_LOOK,
        defaultSkin,
        fillSkins,
        normalizeLook,
        randomAppearance,
        applyLook
    };
})();
