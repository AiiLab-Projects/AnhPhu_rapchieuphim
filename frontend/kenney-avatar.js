(function () {
    // Character model: "Blocky Characters" by Kenney (www.kenney.nl), CC0.
    const BASE = 'assets/kenney-blocky/';
    const MODEL_SCALE = 0.63;
    const ACCESSORY_SCALE = 1.2;
    const SIT_DROP = 0.26;

    const state = { template: null, clips: null, ready: null };
    const materials = {};

    function skinMaterial(letter) {
        if (materials[letter]) return materials[letter];
        const T = window.THREE;
        const tex = new T.TextureLoader().load(BASE + 'Textures/texture-' + letter + '.png');
        tex.flipY = false;
        tex.wrapS = tex.wrapT = T.RepeatWrapping;
        tex.colorSpace = T.SRGBColorSpace;
        tex.magFilter = T.NearestFilter;
        const mat = new T.MeshLambertMaterial({ map: tex });
        materials[letter] = mat;
        return mat;
    }

    function load() {
        if (state.ready) return state.ready;
        state.ready = new window.GLTFLoader().loadAsync(BASE + 'character.glb')
            .then(gltf => {
                state.template = gltf.scene;
                state.clips = gltf.animations;
                return true;
            })
            .catch(err => {
                console.warn('Không tải được mô hình nhân vật, dùng nhân vật dự phòng.', err);
                return false;
            });
        return state.ready;
    }

    function isReady() {
        return !!state.template;
    }

    function create(colorHex, look, parentScene) {
        const T = window.THREE;
        const group = new T.Group();
        const model = state.template.clone(true);
        model.scale.setScalar(MODEL_SCALE);
        group.add(model);

        const part = name => model.getObjectByName(name);
        const head = part('head');
        const torso = part('torso');
        const armL = part('arm-left');
        const armR = part('arm-right');
        const legL = part('leg-left');
        const legR = part('leg-right');

        const anchor = (parent, x, y, z, scale) => {
            const g = new T.Group();
            g.position.set(x, y, z);
            g.scale.setScalar(scale);
            parent.add(g);
            return g;
        };
        const headAnchor = anchor(head, 0, 4, 0, ACCESSORY_SCALE / (0.1 * MODEL_SCALE));
        const torsoAnchor = anchor(torso, 0, 0.75, 0, 1 / MODEL_SCALE);
        const handAnchor = anchor(armR, -0.2, 0, 0, 1 / MODEL_SCALE);

        const mixer = new T.AnimationMixer(model);
        const action = name => mixer.clipAction(state.clips.find(c => c.name === name));
        const idle = action('idle');
        const walk = action('walk');
        const sit = action('sit');
        walk.timeScale = 1.3;
        sit.setLoop(T.LoopOnce, 1);
        sit.clampWhenFinished = true;
        idle.play();
        let current = idle;

        function fadeTo(next) {
            if (current === next) return;
            next.reset().play();
            current.crossFadeTo(next, 0.15, false);
            current = next;
        }

        const avatar = {
            kenney: true,
            look: window.AvatarLook.normalizeLook(look),
            group,
            headGroup: head,
            torsoGroup: torso,
            rightArmGroup: armR,
            anchors: { head: headAnchor, torso: torsoAnchor, hand: handAnchor },
            shirtMat: { color: new T.Color(colorHex) },
            isSitting: false,
            applySkins(lk) {
                const def = window.AvatarLook.defaultSkin('#' + this.shirtMat.color.getHexString());
                head.material = skinMaterial(lk.headSkin || def);
                torso.material = armL.material = armR.material = skinMaterial(lk.bodySkin || def);
                legL.material = legR.material = skinMaterial(lk.legSkin || def);
            },
            updateColor(hex) {
                this.shirtMat.color.set(hex);
                window.AvatarLook.applyLook(this);
            },
            setLook(newLook) {
                this.look = window.AvatarLook.normalizeLook(newLook);
                window.AvatarLook.applyLook(this);
            },
            setAppearance(hex, newLook) {
                this.shirtMat.color.set(hex);
                this.look = window.AvatarLook.normalizeLook(newLook);
                window.AvatarLook.applyLook(this);
            },
            setSittingPose(sitting) {
                if (this.isSitting === sitting) return;
                this.isSitting = sitting;
                if (sitting) {
                    fadeTo(sit);
                    model.rotation.y = Math.PI;
                    model.position.y = -SIT_DROP;
                } else {
                    model.rotation.y = 0;
                    model.position.y = 0;
                    fadeTo(idle);
                }
            },
            animateWalk(isWalking, delta) {
                if (!this.isSitting) fadeTo(isWalking ? walk : idle);
                mixer.update(delta);
            }
        };

        (parentScene || window.scene).add(group);
        window.AvatarLook.applyLook(avatar);
        return avatar;
    }

    window.KenneyAvatar = { load, isReady, create };
})();
