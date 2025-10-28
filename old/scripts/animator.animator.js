W.Modules.use(["Animator.Base"], function(Base) {
    W.Modules.add("Animator.Animator", function() {
        const SEWLAnimatorConfig = {
            create: function create(node) {
                return Object.create(SEWLAnimatorConfig).init(node)
            },
            init: function init(node) {
                let params;
                this.type = (params = node.className.match(/\bAnimator(Fader|Scroller)\b/)) ? params[1] : "";
                this.speed = (params = node.className.match(/\bAnimatorSpeed([0-9]+)\b/)) ? Math.max(0, parseInt(params[1], 10) / 1000) : 1;
                this.interval = (params = node.className.match(/\bAnimatorInterval([0-9]+)\b/)) ? Math.max(this.speed + 0.5, parseInt(params[1], 10) / 1000) : 6;
                this.delay = (params = node.className.match(/\bAnimatorDelay([0-9]+)\b/)) ? Math.max(this.speed + 0.5, parseInt(params[1], 10) / 1000) : this.interval;
                this.loop = (params = node.className.match(/\bAnimatorLoop([01])\b/)) ? params[1] == "1" : true;
                this.autoUpdateEnabled = (params = node.className.match(/\bAnimatorAuto([01])\b/)) ? params[1] == "1" : true;
                this.controlNumberDots = !!node.className.match(/\bAnimatorNumberDots\b/);
                this.staticDotImagePrefix = (params = node.className.match(/\bAnimatorDots([a-zA-Z0-9]+)\b/)) ? params[1] : false;
                this.staticButtonImagePrefix = (params = node.className.match(/\AnimatorButtons([a-zA-Z0-9]+)\b/)) ? params[1] : false;
                this.dotReverse = !!node.className.match(/\bAnimatorDotReverse\b/);
                this.dotGap = (params = node.className.match(/\bAnimatorDotGap([0-9]+)\b/)) ? Math.max(0, parseInt(params[1], 10) / 1000) : 1;
                if (!!node.className.match(/\bAnimatorDotLeft\b/))
                    this.dotPosition = 0;
                else if (!!node.className.match(/\bAnimatorDotCenter\b/))
                    this.dotPosition = 1;
                else if (!!node.className.match(/\bAnimatorDotRight\b/))
                    this.dotPosition = 2;
                else
                    this.dotPosition = -1;
                if (!!node.className.match(/\bAnimatorDirectionAuto\b/))
                    this.autoUpdateDirectionNext = 0;
                else if (!!node.className.match(/\bAnimatorDirectionLeft\b/))
                    this.autoUpdateDirectionNext = -1;
                else if (!!node.className.match(/\bAnimatorDirectionRight\b/))
                    this.autoUpdateDirectionNext = +1;
                else
                    this.autoUpdateDirectionNext = this.autoUpdateEnabled ? 1 : 0;
                if (!!node.className.match(/\bAnimatorMouseoverAuto\b/))
                    this.mouseoverPause = 0;
                else if (!!node.className.match(/\bAnimatorMouseoverEnable\b/))
                    this.mouseoverPause = 1;
                else if (!!node.className.match(/\bAnimatorMouseoverDisable\b/))
                    this.mouseoverPause = -1;
                else
                    this.mouseoverPause = 0;
                this.autoUpdateDirection = this.autoUpdateDirectionNext != 0 ? this.autoUpdateDirectionNext : 1;
                this.panelGutter = (params = node.className.match(/\bAnimatorPanelGutter([0-9]+)\b/)) ? Math.max(0, parseInt(params[1], 10)) : 0;
                this.scrollGap = (params = node.className.match(/\bAnimatorScrollGap([0-9]+)\b/)) ? Math.max(0, parseInt(params[1], 10) / 10000) : 0;
                this.visiblePanels = (params = node.className.match(/\bAnimatorVisiblePanels([0-9]+)\b/)) ? Math.max(1, parseInt(params[1], 10)) : 1;
                if (params = node.className.match(/\bAnimatorVisiblePanelsResponsive([-:0-9]+)\b/)) {
                    this.visiblePanelBreakPoints = [];
                    var ranges = params[1].split("-");
                    for (var i = 0; i < ranges.length; i++) {
                        var range = ranges[i].split(":");
                        var minWidth = parseInt(range[0], 10);
                        var visiblePanels = parseInt(range[1], 10);
                        this.visiblePanelBreakPoints.push([minWidth, visiblePanels])
                    }
                }
                this.isScroller = !node.className.match(/\bAnimatorFader\b/);
                this.uploadedFilesPath = W.ROOT_PATH + "_webedit/uploaded-files/";
                this.otherDotSuffix = "Other.png";
                this.currentDotSuffix = "Current.png";
                this.dotNestClass = "AnimatorDotNest";
                this.dotContainerClass = "AnimatorDots";
                this.otherDotClass = "AnimatorOtherDot";
                this.currentDotClass = "AnimatorCurrentDot";
                this.buttonContainerClass = "AnimatorButtons";
                this.leftButtonClass = "AnimatorLeftButton";
                this.middleButtonClass = "AnimatorMiddleButton";
                this.rightButtonClass = "AnimatorRightButton";
                return this
            }
        };
        const SEWLAnimator = {
            create: function create(node) {
                return Object.create(SEWLAnimator).init(node)
            },
            init: function init(node) {
                this.node = node;
                this.config = SEWLAnimatorConfig.create(node);
                this.inBounds = false;
                this.visiblePanels = 1;
                this.isMouseover = false;
                this.isVisible = true;
                this.hasControls = false;
                this.initGroup();
                this.calcLayout();
                this.initPanels();
                this.initEase();
                this.initUpdate();
                this.initButtons();
                this.initDots();
                this.initObserver();
                this.updateAuto();
                return this
            },
            initGroup: function initGroup() {
                this.animator = Base.Animator.create(this.node, this.config);
                if (this.config.isScroller) {
                    this.mainGroup = Base.Group.Scroller.create(this.animator);
                    this.mainGroup.setGutter(this.config.panelGutter);
                    this.mainGroup.setScrollGap(this.config.scrollGap)
                } else {
                    this.mainGroup = Base.Group.Fader.create(this.animator)
                }
                this.animator.setGroup(this.mainGroup)
            },
            calcLayout: function calcLayout() {
                if (this.config.isScroller) {
                    this.mainGroup.setVisiblePanels(this.visiblePanels);
                    this.mainGroup.setGutter(this.config.panelGutter);
                    this.mainGroup.setScrollGap(this.config.scrollGap)
                }
                return false
            },
            initEase: function initEase() {
                if (this.config.isScroller) {
                    this.ease = Base.Ease.InOutQuad.create(this.animator, this.config.speed);
                    this.animator.setEase(this.ease);
                    this.ease.setPosition(0);
                    this.ease.setTarget(0)
                } else {
                    this.ease = Base.Ease.Linear.create(this.animator, this.config.speed);
                    this.animator.setEase(this.ease);
                    this.ease.setPosition(1);
                    this.ease.setTarget(1)
                }
            },
            initPanels: function initPanels() {
                let parentNode = this.node.firstElementChild;
                while (parentNode && !(parentNode.classList.contains("wSplit") || parentNode.classList.contains("webeditOptionsComponent"))) {
                    parentNode = parentNode.nextElementSibling
                }
                if (!parentNode) {
                    return
                }
                var node = parentNode.classList.contains("wSplit") ? parentNode.firstElementChild : parentNode;
                node = node.firstElementChild;
                while (node) {
                    this.mainGroup.addPanel(node);
                    node = node.nextElementSibling
                }
            },
            initButtons: function initButtons() {
                let parentNode = this.node.firstElementChild;
                while (parentNode && !parentNode.classList.contains(this.config.buttonContainerClass)) {
                    parentNode = parentNode.nextElementSibling
                }
                if (!parentNode) {
                    return
                }
                if (this.mainGroup.panels.length < 2) {
                    parentNode.style.display = "none";
                    return
                }
                var nodes = parentNode.getElementsByTagName("div");
                for (var i = 0; i < nodes.length; i++) {
                    var node = nodes[i];
                    if (node.classList.contains(this.config.leftButtonClass)) {
                        this.leftButton = Base.Button.Left.create(this.animator, node);
                        if (!this.config.loop)
                            this.leftButton.show(false);
                        this.hasControls = true
                    } else if (node.classList.contains(this.config.middleButtonClass)) {
                        this.middleButton = Base.Button.Middle.create(this.animator, node);
                        this.hasControls = true
                    } else if (node.classList.contains(this.config.rightButtonClass)) {
                        this.rightButton = Base.Button.Right.create(this.animator, node);
                        this.hasControls = true
                    }
                }
            },
            initDots: function initDots() {
                let parentNode = this.node.firstElementChild;
                while (parentNode && !parentNode.classList.contains(this.config.dotContainerClass)) {
                    parentNode = parentNode.nextElementSibling
                }
                if (!parentNode) {
                    return
                }
                if (this.mainGroup.panels.length < 2) {
                    parentNode.style.display = "none";
                    return
                }
                var dotparent, dotcurrent, dotother;
                var i, img, container, label;
                var nodes = parentNode.getElementsByTagName("div");
                for (i = 0; i < nodes.length; i++) {
                    var node = nodes[i];
                    if (node.classList.contains(this.config.currentDotClass)) {
                        var imgs = node.getElementsByTagName("img");
                        if (imgs.length > 0) {
                            var img = imgs[0];
                            dotcurrent = img.src
                        } else if (this.config.staticDotImagePrefix != false) {
                            dotcurrent = this.config.uploadedFilesPath + this.config.staticDotImagePrefix + this.config.currentDotSuffix
                        }
                        dotparent = node.parentNode
                    } else if (node.classList.contains(this.config.otherDotClass)) {
                        var imgs = node.getElementsByTagName("img");
                        if (imgs.length > 0) {
                            var img = imgs[0];
                            dotother = img.src
                        } else if (this.config.staticDotImagePrefix != false) {
                            dotother = this.config.uploadedFilesPath + this.config.staticDotImagePrefix + this.config.otherDotSuffix
                        }
                    }
                }
                if (!(dotparent && dotcurrent && dotother)) {
                    parentNode.style.display = "none";
                    return
                }
                this.hasControls = true;
                while (node = dotparent.firstChild)
                    dotparent.removeChild(node);
                this.dots = [];
                this.dotGroup = new Base.Group.Dot.create(this.animator);
                if (this.config.isScroller) {
                    this.sync = Base.Sync.ScrollerFader.create(this.animator, this.dotGroup)
                } else {
                    this.sync = Base.Sync.FaderFader.create(this.animator, this.dotGroup)
                }
                this.animator.addSync(this.sync);
                if (!this.config.dotReverse && this.config.dotPosition < 0) {
                    for (i = 0; i < this.mainGroup.panels.length; i++) {
                        var dot = Base.Control.Dot.create(this.animator, i, dotparent, dotother, dotcurrent);
                        this.dots[i] = dot;
                        this.dotGroup.addPanel(dot.fgImage)
                    }
                } else {
                    dotparent.style.position = "relative";
                    dotparent.style.top = "0";
                    if (this.config.dotReverse) {
                        if (this.config.dotPosition == 0) {
                            dotparent.style.left = Math.round((this.mainGroup.panels.length - 1) * (1 + this.config.dotGap) * 10000) / 100 + "%"
                        } else if (this.config.dotPosition == 1) {
                            dotparent.style.left = Math.round(((this.mainGroup.panels.length - 1) * (1 + this.config.dotGap) - 1) / 2 * 10000) / 100 + "%"
                        } else {
                            dotparent.style.left = "0"
                        }
                    } else {
                        if (this.config.dotPosition == 0) {
                            dotparent.style.left = "0"
                        } else if (this.config.dotPosition == 1) {
                            dotparent.style.left = "-" + Math.round((this.mainGroup.panels.length * (1 + this.config.dotGap) - this.config.dotGap) / 2 * 10000) / 100 + "%"
                        } else {
                            dotparent.style.left = "-" + Math.round((this.mainGroup.panels.length - 1) * (1 + this.config.dotGap) * 10000) / 100 + "%"
                        }
                    }
                    if (this.config.dotReverse) {
                        i = this.mainGroup.panels.length - 1;
                        var step = -1;
                        var stop = -1
                    } else {
                        i = 0;
                        var step = 1;
                        var stop = this.mainGroup.panels.length
                    }
                    for (; i != stop; i += step) {
                        var dot = Base.Control.Dot.create(this.animator, i, dotparent, dotother, dotcurrent);
                        this.dots[i] = dot;
                        if (i + step != stop) {
                            container = document.createElement("div");
                            container.className = this.config.dotNestClass;
                            dotparent.appendChild(container);
                            dotparent = container
                        }
                    }
                    for (i = 0; i < this.dots.length; i++) {
                        this.dotGroup.addPanel(this.dots[i].fgImage)
                    }
                }
            },
            initObserver: function initObserver() {
                this.observer = Base.Observer.create(this.node, this.onUpdateObserver.bind(this));
                if (this.inBounds = this.observer.intersecting()) {
                    this.mainGroup.loadImages(-1, this.visiblePanels)
                }
            },
            onUpdateObserver: function onUpdateObserver(intersecting) {
                if (this.inBounds == intersecting)
                    return;
                if (this.inBounds = intersecting) {
                    this.mainGroup.loadImages(this.mainGroup.currentPanel - 1, this.mainGroup.currentPanel + this.visiblePanels)
                }
                this.updateAuto()
            },
            initUpdate: function initUpdate() {
                let _this = this;
                this.autoUpdate = Base.AutoUpdate.create(this.animator, this.config);
                this.animator.setAutoUpdate(this.autoUpdate);
                Base.Visibility.subscribe(this.onVisibility.bind(this));
                this.node.addEventListener("mouseenter", function(e) {
                    _this.setMouseover(true)
                }, false);
                this.node.addEventListener("mousemove", function(e) {
                    _this.setMouseover(true)
                }, false);
                this.node.addEventListener("mouseleave", function(e) {
                    _this.setMouseover(false)
                }, false)
            },
            onVisibility: function onVisibility(isVisible) {
                if (this.isVisible != isVisible) {
                    this.isVisible = isVisible;
                    this.updateAuto()
                }
            },
            setMouseover: function setMouseover(mouseover) {
                if (this.isMouseover != mouseover) {
                    this.isMouseover = mouseover;
                    console.log("Mouseover", this.node, this.isMouseover);
                    this.updateAuto()
                }
            },
            updateAuto: function updateAuto() {
                if (this.mainGroup.panels.length > this.visiblePanels && this.isVisible && this.inBounds && (!this.isMouseover || this.config.mouseoverPause < 0 || this.config.mouseoverPause == 0 && !this.hasControls)) {
                    this.autoUpdate.start()
                } else {
                    this.autoUpdate.stop()
                }
            },
            setLeftButton: function setLeftButton(node) {
                this.leftButton = Base.Button.Left.create(this.animator, node)
            },
            setMiddleButton: function setMiddleButton(node) {
                this.middleButton = Base.Button.Middle.create(this.animator, node)
            },
            setRightButton: function setRightButton(node) {
                this.rightButton = Base.Button.Right.create(this.animator, node)
            }
        };
        return {
            init: SEWLAnimator.create,
            create: SEWLAnimator.create,
            Animator: SEWLAnimator
        }
    })
});
