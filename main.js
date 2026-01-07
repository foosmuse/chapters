const SERVICES_DATA = {
    7: {
        title: "Chapter 7: JavaScript Objects",
        examples: [
            { source: "user", title: "Creating an Object", code: `const car = {type:"Fiat", model:"500", color:"white"};\nreturn JSON.stringify(car);` },
            { source: "user", title: "Accessing Property (Dot)", code: `const person = {firstName:"Fowziyo", lastName:"Muuse"};\nreturn person.firstName;` },
            { source: "user", title: "Accessing Property (Bracket)", code: `const person = {firstName:"Fowziyo", lastName:"Muuse"};\nreturn person["lastName"];` },
            { source: "user", title: "Adding Property", code: `const person = {firstName:"Fowziyo"};\nperson.age = 20;\nreturn JSON.stringify(person);` },
            { source: "user", title: "Deleting Property", code: `const person = {firstName:"Fowziyo", age:20};\ndelete person.age;\nreturn JSON.stringify(person);` },
            { source: "user", title: "Object Method", code: `const person = {firstName:"Fowziyo", lastName:"Muuse", fullName: function() {return this.firstName + " " + this.lastName;}};\nreturn person.fullName();` },
            { source: "user", title: "Nested Objects", code: `const myObj = {name: "Fowziyo", cars: {car1:"Ford", car2:"BMW"}};\nreturn myObj.cars.car2;` },
            { source: "user", title: "Object.keys()", code: `const person = {firstName:"Fowziyo", lastName:"Muuse", age:20};\nreturn Object.keys(person);` },
            { source: "user", title: "Object.values()", code: `const person = {firstName:"Fowziyo", lastName:"Muuse", age:20};\nreturn Object.values(person);` },
            { source: "user", title: "Object.entries()", code: `const person = {firstName:"Fowziyo", age:20};\nreturn JSON.stringify(Object.entries(person));` },
            { source: "user", title: "JSON.stringify()", code: `const person = {name:"Fowziyo", age:20};\nreturn JSON.stringify(person);` },
            { source: "user", title: "JSON.parse()", code: `const txt = '{"name":"Fowziyo", "age":20, "city":"Mogadishu"}';\nconst obj = JSON.parse(txt);\nreturn obj.name;` },
            { source: "user", title: "Object.assign()", code: `const target = {a:1, b:2};\nconst source = {b:4, c:5};\nconst returnedTarget = Object.assign(target, source);\nreturn JSON.stringify(returnedTarget);` },
            { source: "user", title: "Spread Operator", code: `const first = {a:1};\nconst second = {b:2};\nconst combined = {...first, ...second};\nreturn JSON.stringify(combined);` },
            { source: "user", title: "Property Shorthand", code: `const name = "Fowziyo";\nconst obj = {name};\nreturn JSON.stringify(obj);` },
            { source: "user", title: "Method Shorthand", code: `const obj = { sum(a,b) { return a+b; } };\nreturn obj.sum(5,10);` },
            { source: "user", title: "In Operator", code: `const car = {make: 'Honda', model: 'Accord'};\nreturn ('make' in car);` },
            { source: "user", title: "Looping Objects", code: `const person = {fname:"Fowziyo", lname:"Muuse", age:20};\nlet txt = "";\nfor (let x in person) { txt += person[x] + " "; }\nreturn txt;` },
            { source: "user", title: "Destructuring", code: `const person = {firstName:"Fowziyo", lastName:"Muuse"};\nconst {firstName, lastName} = person;\nreturn firstName + " " + lastName;` },
            { source: "user", title: "Prevent Extensions", code: `const object1 = {};\nObject.preventExtensions(object1);\ntry { object1.property1 = 33; } catch (e) {}\nreturn Object.isExtensible(object1);` },
            { source: "pro", title: "⭐ Object Freezing", code: `const obj = { prop: 42 };\nObject.freeze(obj);\nobj.prop = 33;\nreturn obj.prop; // Still 42` },
            { source: "pro", title: "⭐ Modern Map Object", code: `const map = new Map();\nmap.set('name', 'Fowziyo');\nreturn map.get('name');` }
        ]
    },
    8: {
        title: "Chapter 8: DOM Manipulation",
        examples: [
            { source: "user", title: "getElementById", html: "<div id='u-d1'>Hello</div>", code: `document.getElementById('u-d1').innerHTML = "Hello World";` },
            { source: "user", title: "Get Content", html: "<div id='u-d2'>Some text</div>", code: `return document.getElementById('u-d2').innerHTML;` },
            { source: "user", title: "Change Color", html: "<div id='u-d3'>I am Pink</div>", code: `document.getElementById('u-d3').style.color = "#ff2d75";` },
            { source: "user", title: "Change Font Size", html: "<div id='u-d4'>Small Text</div>", code: `document.getElementById('u-d4').style.fontSize = "24px";` },
            { source: "user", title: "Hide Element", html: "<div id='u-d5'>Now you see me</div>", code: `document.getElementById('u-d5').style.display = "none";` },
            { source: "user", title: "Show Element", html: "<div id='u-d6' style='display:none'>Peekaboo!</div>", code: `document.getElementById('u-d6').style.display = "block";` },
            { source: "user", title: "Change Background", html: "<div id='u-d7'>Background</div>", code: `document.getElementById('u-d7').style.background = "#00d2ff";` },
            { source: "user", title: "Set Attribute", html: "<img id='u-img1' alt='image' style='width:50px'>", code: `document.getElementById('u-img1').setAttribute('src', 'https://via.placeholder.com/50');` },
            { source: "user", title: "Get Attribute", html: "<div id='u-d9' class='myClass'></div>", code: `return document.getElementById('u-d9').getAttribute('class');` },
            { source: "user", title: "Create Element", html: "<div id='u-d10'></div>", code: `const p = document.createElement("p"); p.innerText="New P"; document.getElementById('u-d10').appendChild(p);` },
            { source: "user", title: "Remove Element", html: "<div id='u-d11'><p id='u-p1'>Remove Me</p></div>", code: `const elm = document.getElementById('u-p1'); if(elm) elm.remove();` },
            { source: "user", title: "Query Selector", html: "<div class='u-example'>Class Item</div>", code: `document.querySelector('.u-example').style.color = '#ff2d75';` },
            { source: "user", title: "Query Selector All", html: "<span class='u-test'>1</span> <span class='u-test'>2</span>", code: `const list = document.querySelectorAll('.u-test'); list[0].style.color='#ff2d75'; list[1].style.color='#ff2d75';` },
            { source: "user", title: "ClassList Add", html: "<div id='u-d14'>Box</div>", code: `document.getElementById('u-d14').classList.add('newClass'); return document.getElementById('u-d14').className;` },
            { source: "user", title: "ClassList Remove", html: "<div id='u-d15' class='foo'>Box</div>", code: `document.getElementById('u-d15').classList.remove('foo'); return document.getElementById('u-d15').className;` },
            { source: "user", title: "ClassList Toggle", html: "<div id='u-d16' class='foo'>Toggle</div>", code: `document.getElementById('u-d16').classList.toggle('foo');` },
            { source: "user", title: "Inner Text vs HTML", html: "<div id='u-d17'></div>", code: `document.getElementById('u-d17').innerText = "<b>Bold? No.</b>";` },
            { source: "user", title: "Parent Node", html: "<div id='u-parent'><div id='u-child'>Child</div></div>", code: `return document.getElementById('u-child').parentNode.id;` },
            { source: "user", title: "Child Nodes", html: "<div id='u-list'><p>1</p><p>2</p></div>", code: `return document.getElementById('u-list').children.length;` },
            { source: "user", title: "Document Title", html: "", code: `const old = document.title; document.title = "Fowziyo Portfolio"; return "Updated: " + document.title;` },
            { source: "pro", title: "⭐ Glassmorphism Inject", html: "<div id='pro-glass' style='width:100px;height:50px'>Normal</div>", code: `const el = document.getElementById('pro-glass'); el.style.background='rgba(255,255,255,0.1)'; el.style.backdropFilter='blur(10px)'; el.innerText='Glassy';` }
        ]
    },
    9: {
        title: "Chapter 9: Event Handling",
        examples: [
            {
                title: "OnClick Alert",
                html: "<button id='btn1' class='run-btn'>Click Me</button>",
                code: `btn.onclick = () => alert('Action Triggered!');`,
                init: (container) => { container.querySelector('#btn1').onclick = () => alert('Button Clicked Successfully!'); }
            },
            {
                title: "OnMouseOver Effect",
                html: "<div id='div2' style='background:#ccc;width:100%;height:50px;border-radius:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#000;font-weight:bold'>Hover Me</div>",
                code: `el.onmouseover = () => el.style.background = '#ff2d75';`,
                init: (container) => {
                    const el = container.querySelector('#div2');
                    el.onmouseover = () => { el.style.background = '#ff2d75'; el.style.color = '#fff'; el.innerText = 'Active!'; };
                    el.onmouseout = () => { el.style.background = '#ccc'; el.style.color = '#000'; el.innerText = 'Hover Me'; };
                }
            },
            {
                title: "OnInput Real-time",
                html: "<input id='in5' placeholder='Type something...' style='width:100%'> <div id='out5' style='margin-top:10px;color:var(--secondary)'></div>",
                code: `input.oninput = () => display.innerText = input.value;`,
                init: (container) => { container.querySelector('#in5').oninput = function () { container.querySelector('#out5').innerText = 'You typed: ' + this.value; }; }
            },
            {
                title: "OnChange Selection",
                html: "<select id='sel6' style='width:100%;padding:8px;border-radius:8px;background:#333;color:#fff'><option>Select Color</option><option>Red</option><option>Blue</option><option>Green</option></select>",
                code: `select.onchange = () => alert('Selected: ' + this.value);`,
                init: (container) => { container.querySelector('#sel6').onchange = function () { alert('You selected: ' + this.value); }; }
            },
            {
                title: "OnFocus & OnBlur",
                html: "<input id='in7' placeholder='Focus for neon border' style='width:100%'>",
                code: `el.onfocus = () => el.style.borderColor = '#00d2ff';`,
                init: (container) => {
                    const el = container.querySelector('#in7');
                    el.onfocus = () => el.style.boxShadow = '0 0 15px #00d2ff';
                    el.onblur = () => el.style.boxShadow = 'none';
                }
            },
            {
                title: "OnKeyDown Detection",
                html: "<input id='in9' placeholder='Press any key' style='width:100%'> <div id='out9' style='margin-top:10px'></div>",
                code: `el.onkeydown = (e) => log(e.key);`,
                init: (container) => { container.querySelector('#in9').onkeydown = (e) => { container.querySelector('#out9').innerText = 'Last Key: ' + e.key; }; }
            },
            {
                title: "Double Click (dbclick)",
                html: "<div id='btn16' class='run-btn' style='width:100%;text-align:center'>Double Click Me</div>",
                code: `el.ondblclick = () => alert('Double Action!');`,
                init: (container) => { container.querySelector('#btn16').ondblclick = () => alert('Double Click Detected!'); }
            },
            {
                title: "Window Resize Listener",
                html: "<p style='font-size:0.8rem;text-align:center'>Resize your browser and check console</p>",
                code: `window.onresize = () => console.log('Resized');`,
                init: (container) => { window.addEventListener('resize', () => console.log('Portfolio: Browser Resized')); }
            },
            {
                title: "Form Submission Control",
                html: "<form id='f19' style='display:flex;gap:10px'><input placeholder='Required' required style='flex:1'><button class='run-btn'>Go</button></form>",
                code: `form.onsubmit = (e) => e.preventDefault();`,
                init: (container) => { container.querySelector('#f19').onsubmit = (e) => { e.preventDefault(); alert('Form Intercepted! Default reload prevented.'); }; }
            },
            {
                title: "Copy Protection/Detection",
                html: "<input value='Try to copy this text' style='width:100%' id='in20'>",
                code: `input.oncopy = () => alert('Copied!');`,
                init: (container) => { container.querySelector('#in20').oncopy = () => alert('Copy action detected! Content recorded.'); }
            },
            {
                title: "AddEventListener Method",
                html: "<button id='btn11' class='run-btn'>Standard Listener</button>",
                code: `el.addEventListener('click', handler);`,
                init: (container) => { container.querySelector('#btn11').addEventListener("click", () => alert("Success using addEventListener!")); }
            },
            {
                title: "Event Delegation/Bubbling",
                html: "<div id='p15' style='padding:15px;background:#222;border-radius:12px;cursor:pointer'>Parent Div <button id='btn15' class='run-btn' style='margin-left:10px'>Child Button</button></div>",
                code: `e.stopPropagation(); // Stops parent click`,
                init: (container) => {
                    container.querySelector('#p15').onclick = () => alert('Parent Clicked');
                    container.querySelector('#btn15').onclick = (e) => { e.stopPropagation(); alert('Only Button Clicked (StopPropagation)'); };
                }
            },
            {
                title: "Right Click ContextMenu",
                html: "<div id='ctx' style='width:100%;height:50px;background:#333;display:flex;align-items:center;justify-content:center;border-radius:10px'>Right Click Here</div>",
                code: `el.oncontextmenu = (e) => e.preventDefault();`,
                init: (container) => { container.querySelector('#ctx').oncontextmenu = (e) => { e.preventDefault(); alert('Right Click Blocked! Custom menu could go here.'); }; }
            },
            {
                title: "Drag and Drop Events",
                html: "<div draggable='true' id='drag' style='padding:10px;background:var(--primary);border-radius:8px;text-align:center'>Drag Me</div>",
                code: `el.ondragstart = () => log('Dragging');`,
                init: (container) => {
                    const drag = container.querySelector('#drag');
                    drag.ondragstart = () => drag.style.opacity = '0.5';
                    drag.ondragend = () => drag.style.opacity = '1';
                }
            },
            {
                title: "Scroll Tracking",
                html: "<div id='scroller' style='height:80px;overflow-y:scroll;background:#111;padding:10px;border-radius:8px'>Scroll down...<div style='height:200px'></div></div> <div id='sc-out' style='color:var(--secondary)'></div>",
                code: `el.onscroll = () => log('Scrolling');`,
                init: (container) => { container.querySelector('#scroller').onscroll = function () { container.querySelector('#sc-out').innerText = 'Scroll Y: ' + this.scrollTop + 'px'; }; }
            }
        ]
    }
};

// --- STYLES ---
const injectStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
        :root {
            --primary: #ff2d75;
            --secondary: #00d2ff;
            --bg: #0a0a0c;
            --card-bg: rgba(255, 255, 255, 0.05);
            --glass: rgba(255, 255, 255, 0.1);
            --text: #ffffff;
            --text-muted: #b0b0b0;
            --font: 'Outfit', sans-serif;
            --nav-width: 250px;
        }

        * {
            box-sizing: border-box;
            font-family: var(--font);
            transition: all 0.2s ease;
        }

        body {
            background: var(--bg);
            color: var(--text);
            margin: 0;
            padding: 0;
            overflow-x: hidden;
            background-image: 
                radial-gradient(circle at 10% 20%, rgba(255, 45, 117, 0.1) 0%, transparent 40%),
                radial-gradient(circle at 90% 80%, rgba(0, 210, 255, 0.1) 0%, transparent 40%);
            min-height: 100vh;
        }

        #app {
            display: flex;
            min-height: 100vh;
        }

        /* Top Navigation */
        .top-nav {
            position: fixed;
            top: 0;
            left: var(--nav-width);
            right: 0;
            height: 70px;
            background: rgba(10, 10, 12, 0.8);
            backdrop-filter: blur(10px);
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 40px;
            z-index: 1000;
            border-bottom: 1px solid var(--glass);
        }

        .logo {
            font-size: 1.5rem;
            font-weight: 800;
            background: linear-gradient(90deg, var(--primary), var(--secondary));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        /* Sidebar Navigation */
        .side-nav {
            width: var(--nav-width);
            height: 100vh;
            background: rgba(15, 15, 20, 0.95);
            border-right: 1px solid var(--glass);
            position: fixed;
            left: 0;
            top: 0;
            display: flex;
            flex-direction: column;
            padding: 40px 20px;
            z-index: 1001;
        }

        .nav-item {
            padding: 15px 20px;
            margin-bottom: 10px;
            cursor: pointer;
            border-radius: 12px;
            font-weight: 500;
            color: var(--text-muted);
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .nav-item:hover {
            background: var(--glass);
            color: var(--text);
        }

        .nav-item.active {
            background: linear-gradient(90deg, var(--primary), var(--secondary));
            color: white;
            box-shadow: 0 4px 15px rgba(255, 45, 117, 0.3);
        }

        /* Main Content Area */
        .main-content {
            margin-left: var(--nav-width);
            margin-top: 70px;
            flex: 1;
            padding: 40px;
            max-width: 1200px;
            width: 100%;
        }

        /* Home Page */
        .hero {
            text-align: center;
            padding: 80px 0;
            animation: fadeIn 0.8s ease-out;
        }

        .hero h1 {
            font-size: 4rem;
            margin-bottom: 20px;
            font-weight: 800;
        }

        .hero p {
            font-size: 1.2rem;
            color: var(--text-muted);
            max-width: 600px;
            margin: 0 auto 40px;
        }

        /* Assignment Page */
        .assignment-tabs {
            display: flex;
            gap: 15px;
            margin-bottom: 30px;
            flex-wrap: wrap;
        }

        .tab-btn {
            background: var(--card-bg);
            border: 1px solid var(--glass);
            padding: 10px 20px;
            border-radius: 30px;
            color: white;
            cursor: pointer;
            font-weight: 600;
            font-size: 0.9rem;
        }

        .tab-btn.active {
            background: var(--primary);
            border-color: var(--primary);
            box-shadow: 0 0 15px rgba(255, 45, 117, 0.3);
        }

        .examples-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 20px;
        }

        .example-card {
            background: var(--card-bg);
            border: 1px solid var(--glass);
            padding: 25px;
            border-radius: 18px;
            display: flex;
            flex-direction: column;
            gap: 15px;
            animation: fadeIn 0.5s ease-out forwards;
        }

        .example-card h4 {
            margin: 0;
            color: var(--secondary);
            font-size: 1.1rem;
        }

        .code-block {
            background: #000;
            padding: 12px;
            border-radius: 8px;
            font-family: monospace;
            font-size: 0.85rem;
            color: #00ffbc;
            overflow-x: auto;
            white-space: pre-wrap;
            border: 1px solid rgba(0, 255, 188, 0.1);
        }

        .interactive-area {
            background: rgba(255,255,255,0.03);
            border: 1px dashed var(--glass);
            padding: 15px;
            border-radius: 10px;
            min-height: 50px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }

        .run-btn {
            background: transparent;
            border: 1px solid var(--secondary);
            color: var(--secondary);
            padding: 6px 12px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 0.8rem;
            font-weight: 600;
        }

        .run-btn:hover {
            background: var(--secondary);
            color: #000;
        }

        .result-box {
            font-family: monospace;
            font-size: 0.8rem;
            color: var(--text-muted);
            margin-top: 5px;
            word-break: break-all;
        }

        /* About Page */
        .about-grid {
            display: grid;
            grid-template-columns: 1fr 1.2fr;
            gap: 40px;
            align-items: start;
        }

        .profile-img-container {
            width: 100%;
            aspect-ratio: 0.9;
            border-radius: 24px;
            overflow: hidden;
            border: 1px solid var(--glass);
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .profile-img-container img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .skill-tag {
            background: var(--glass);
            padding: 6px 14px;
            border-radius: 30px;
            font-size: 0.85rem;
            border: 1px solid var(--glass);
        }

        /* Contact Page Form */
        .form-container {
            background: var(--card-bg);
            padding: 40px;
            border-radius: 24px;
            border: 1px solid var(--glass);
            max-width: 600px;
            margin: 0 auto;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            margin-bottom: 8px;
            color: var(--text-muted);
            font-size: 0.9rem;
        }

        .form-group input, .form-group textarea {
            width: 100%;
            padding: 14px;
            background: rgba(0,0,0,0.3);
            border: 1px solid var(--glass);
            border-radius: 12px;
            color: white;
            outline: none;
        }

        .submit-btn {
            width: 100%;
            padding: 16px;
            background: linear-gradient(90deg, var(--primary), var(--secondary));
            border: none;
            border-radius: 12px;
            color: white;
            font-weight: 700;
            cursor: pointer;
            margin-top: 10px;
        }

        .error-msg {
            color: var(--primary);
            font-size: 0.75rem;
            margin-top: 5px;
            display: none;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .page-transition {
            animation: fadeIn 0.4s ease-out forwards;
        }

        @media (max-width: 768px) {
            .side-nav { width: 70px; padding: 40px 10px; }
            .nav-text { display: none; }
            .top-nav { left: 70px; }
            .main-content { margin-left: 70px; padding: 20px; }
            .about-grid { grid-template-columns: 1fr; }
        }
    `;
    document.head.appendChild(style);
};

// --- CORE LOGIC ---

const APP_STATE = {
    currentPage: 'home',
    assignmentChapter: 7
};

const PERSONAL_INFO = {
    name: "Fowziyo Muuse Warsame",
    id: "c5240063",
    number: "+252 61 6680211",
    skills: ["UI/UX Designer", "Frontend Developer", "Visual Artist"],
    aboutText: "I am a passionate designer dedicated to creating beautiful and functional digital experiences. With a keen eye for detail and a love for modern aesthetics, I strive to push the boundaries of what's possible on the web."
};

const navigateTo = (page) => {
    APP_STATE.currentPage = page;
    window.scrollTo(0, 0);
    renderApp();
};

const runExample = (index, codeStr, resultId) => {
    const resultDiv = document.getElementById(resultId);
    try {
        // Evaluate the code. Using a function constructor to allow 'return'
        const func = new Function(codeStr);
        const result = func();
        resultDiv.innerText = "Value: " + (result !== undefined ? result : "Executed Successfully");
        resultDiv.style.color = "#00ffbc";
    } catch (err) {
        resultDiv.innerText = "Error: " + err.message;
        resultDiv.style.color = "#ff2d75";
    }
};

const renderAssignment = () => {
    const container = document.createElement('div');
    container.className = 'page-transition';

    const header = document.createElement('div');
    header.style.marginBottom = '30px';
    header.innerHTML = `
        <h2 style="margin:0 0 10px 0;">Curriculum Assignments</h2>
        <p style="color:var(--text-muted)">Interactive examples from Chapter 7, 8, and 9</p>
    `;
    container.appendChild(header);

    const tabs = document.createElement('div');
    tabs.className = 'assignment-tabs';
    [7, 8, 9].forEach(ch => {
        const btn = document.createElement('button');
        btn.className = `tab-btn ${APP_STATE.assignmentChapter === ch ? 'active' : ''}`;
        btn.textContent = `Chapter ${ch}`;
        btn.onclick = () => {
            APP_STATE.assignmentChapter = ch;
            renderApp();
        };
        tabs.appendChild(btn);
    });
    container.appendChild(tabs);

    const data = SERVICES_DATA[APP_STATE.assignmentChapter];
    const grid = document.createElement('div');
    grid.className = 'examples-grid';

    data.examples.forEach((ex, idx) => {
        const card = document.createElement('div');
        card.className = 'example-card';
        if (ex.source === 'pro') card.style.border = '1px solid var(--secondary)';
        card.style.animationDelay = `${idx * 0.05}s`;

        const titleHeader = document.createElement('div');
        titleHeader.style.display = 'flex';
        titleHeader.style.justifyContent = 'space-between';
        titleHeader.style.alignItems = 'center';

        const title = document.createElement('h4');
        title.style.margin = '0';
        title.textContent = ex.title;
        titleHeader.appendChild(title);

        const badge = document.createElement('span');
        badge.style.fontSize = '0.7rem';
        badge.style.padding = '2px 8px';
        badge.style.borderRadius = '20px';
        badge.style.fontWeight = 'bold';
        badge.style.textTransform = 'uppercase';
        if (ex.source === 'pro') {
            badge.style.background = 'var(--secondary)';
            badge.style.color = '#000';
            badge.textContent = 'Antigravity AI';
        } else {
            badge.style.background = 'var(--glass)';
            badge.style.color = 'var(--text-muted)';
            badge.textContent = 'Student Code';
        }
        titleHeader.appendChild(badge);
        card.appendChild(titleHeader);

        if (ex.code) {
            const code = document.createElement('div');
            code.className = 'code-block';
            code.textContent = ex.code;
            card.appendChild(code);
        }

        const interactive = document.createElement('div');
        interactive.className = 'interactive-area';
        interactive.id = `demo-${APP_STATE.assignmentChapter}-${idx}`;

        if (ex.html) {
            interactive.innerHTML = ex.html;
        }

        card.appendChild(interactive);

        const controls = document.createElement('div');
        controls.style.display = 'flex';
        controls.style.alignItems = 'center';
        controls.style.gap = '15px';

        const runBtn = document.createElement('button');
        runBtn.className = 'run-btn';
        runBtn.textContent = ex.code ? 'Run Code' : 'Try Interaction';

        const resultId = `res-${APP_STATE.assignmentChapter}-${idx}`;
        runBtn.onclick = () => {
            if (ex.code) {
                runExample(idx, ex.code, resultId);
            } else {
                alert('Interact with the element above!');
            }
        };
        controls.appendChild(runBtn);

        const resDisplay = document.createElement('div');
        resDisplay.id = resultId;
        resDisplay.className = 'result-box';
        controls.appendChild(resDisplay);

        card.appendChild(controls);
        grid.appendChild(card);

        // Initialize Chapter 9 style events
        if (ex.init) {
            setTimeout(() => {
                const area = document.getElementById(`demo-${APP_STATE.assignmentChapter}-${idx}`);
                if (area) ex.init(area);
            }, 0);
        }
    });

    container.appendChild(grid);
    return container;
};

const renderHome = () => {
    const container = document.createElement('div');
    container.className = 'hero page-transition';
    container.innerHTML = `
        <h1 style="background: linear-gradient(90deg, #fff, #888); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Design with <span style="color:var(--primary)">Purpose</span></h1>
        <p>Welcome to the digital portfolio of Fowziyo Muuse Warsame. A creative fusion of high-end design and robust frontend engineering.</p>
        <div style="display:flex; justify-content:center; gap:20px; margin-top:20px;">
            <button class="submit-btn" style="width: auto; padding: 15px 40px;" onclick="navigateTo('about')">View Profile</button>
            <button class="submit-btn" style="width: auto; padding: 15px 40px; background: var(--glass); border: 1px solid var(--glass);" onclick="navigateTo('assignment')">See Assignments</button>
        </div>
    `;
    return container;
};

const renderAbout = () => {
    const container = document.createElement('div');
    container.className = 'page-transition';
    container.innerHTML = `
        <h2 style="margin-bottom: 40px;">About Me</h2>
        <div class="about-grid">
            <div class="profile-img-container">
                <img src="WhatsApp Image 2026-01-06 at 9.10.19 PM.jpeg" alt="Fowziyo Muuse Warsame" onerror="this.src='https://via.placeholder.com/600x600?text=Fowziyo+Designer'">
            </div>
            <div class="info-content">
                <h3 style="font-size: 2.2rem; margin: 0 0 10px 0;">${PERSONAL_INFO.name}</h3>
                <p style="color: var(--secondary); font-weight: 700; letter-spacing: 1px;">STUDENT ID: ${PERSONAL_INFO.id}</p>
                <p style="line-height: 1.8; color: var(--text-muted); font-size: 1.05rem;">${PERSONAL_INFO.aboutText}</p>
                
                <h4 style="margin-top: 35px; border-bottom: 1px solid var(--glass); padding-bottom: 10px;">Expertise</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 15px;">
                    ${PERSONAL_INFO.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    <span class="skill-tag" style="border-color: var(--primary); color: var(--primary);">JavaScript Mastery</span>
                </div>
                
                <div style="margin-top: 35px; display: grid; gap: 15px;">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <span style="background: var(--glass); width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 50%;">📞</span>
                        <span style="font-weight: 600;">${PERSONAL_INFO.number}</span>
                    </div>
                </div>

                <div style="margin-top: 30px; display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                    <a href="https://calendar.google.com/calendar/u/0/r?pli=1" target="_blank" style="background: var(--glass); padding: 15px; border-radius: 15px; text-decoration: none; color: white; display: flex; flex-direction: column; gap: 5px; border: 1px solid var(--glass);">
                        <span style="font-size: 1.2rem;">📅</span>
                        <span style="font-size: 0.8rem; color: var(--secondary); font-weight: 800;">SCHEDULE</span>
                        <span style="font-size: 0.9rem;">Google Calendar</span>
                    </a>
                    <a href="https://99designs.com/inspiration/websites/sales" target="_blank" style="background: var(--glass); padding: 15px; border-radius: 15px; text-decoration: none; color: white; display: flex; flex-direction: column; gap: 5px; border: 1px solid var(--glass);">
                        <span style="font-size: 1.2rem;">🎨</span>
                        <span style="font-size: 0.8rem; color: var(--primary); font-weight: 800;">PORTFOLIO</span>
                        <span style="font-size: 0.9rem;">99Designs Insp.</span>
                    </a>
                </div>
            </div>
        </div>
    `;
    return container;
};

const renderContact = () => {
    const container = document.createElement('div');
    container.className = 'page-transition';
    container.innerHTML = `
        <h2 style="text-align: center; margin-bottom: 10px;">Secure Registration</h2>
        <p style="text-align: center; color: var(--text-muted); margin-bottom: 40px;">Verification required for premium access</p>
        <div class="form-container">
            <form id="regForm">
                <div class="form-group">
                    <label>Full Legal Name</label>
                    <input type="text" id="fullName" placeholder="Enter 3-part name" required>
                    <div id="nameError" class="error-msg">⚠ Please enter your full name (triplet) as per ID.</div>
                </div>
                <div class="form-group">
                    <label>Mobile Number</label>
                    <input type="text" id="phone" value="+252 " required>
                    <div id="phoneError" class="error-msg">⚠ Valid Somali format (+252 & 9 digits) required.</div>
                </div>
                <div class="form-group">
                    <label>Student ID Code</label>
                    <input type="text" id="idCode" placeholder="c52..." required>
                    <div id="idError" class="error-msg">⚠ Access denied. ID must match system records.</div>
                </div>
                <button type="submit" class="submit-btn" id="submitBtn">Authenticate & Submit</button>
            </form>
        </div>
    `;

    setTimeout(() => {
        const form = document.getElementById('regForm');
        if (!form) return;
        form.onsubmit = (e) => {
            e.preventDefault();
            const name = document.getElementById('fullName').value;
            const phone = document.getElementById('phone').value;
            const id = document.getElementById('idCode').value;

            let isValid = true;
            if (name.trim().split(' ').length < 3) {
                document.getElementById('nameError').style.display = 'block';
                isValid = false;
            } else { document.getElementById('nameError').style.display = 'none'; }

            const phoneRegex = /^\+252\s?\d{9,10}$/;
            if (!phoneRegex.test(phone)) {
                document.getElementById('phoneError').style.display = 'block';
                isValid = false;
            } else { document.getElementById('phoneError').style.display = 'none'; }

            if (id.toLowerCase() !== PERSONAL_INFO.id.toLowerCase()) {
                document.getElementById('idError').style.display = 'block';
                isValid = false;
            } else { document.getElementById('idError').style.display = 'none'; }

            if (isValid) {
                alert('Success! Registration Verified for Fowziyo Muuse Warsame.');
                form.reset();
            }
        };
    }, 0);

    return container;
};

const createSidebar = () => {
    const nav = document.createElement('nav');
    nav.className = 'side-nav';
    const items = [
        { id: 'home', label: 'Home', icon: '🏠' },
        { id: 'assignment', label: 'Assignment', icon: '📚' },
        { id: 'about', label: 'About Me', icon: '👤' },
        { id: 'contact', label: 'Contact', icon: '✉️' }
    ];
    items.forEach(item => {
        const div = document.createElement('div');
        div.className = `nav-item ${APP_STATE.currentPage === item.id ? 'active' : ''}`;
        div.innerHTML = `<span>${item.icon}</span> <span class="nav-text">${item.label}</span>`;
        div.onclick = () => navigateTo(item.id);
        nav.appendChild(div);
    });
    return nav;
};

const createTopNav = () => {
    const hdr = document.createElement('header');
    hdr.className = 'top-nav';
    hdr.innerHTML = `
        <div class="logo">FOWZIYO<span style="color:var(--text-muted); font-weight:300">.STUDIO</span></div>
        <div class="user-status" style="font-size:0.8rem; font-weight:600; opacity:0.8">ID: ${PERSONAL_INFO.id} | <span style="color:var(--secondary)">ACTIVE SESSION</span></div>
    `;
    return hdr;
};

const renderApp = () => {
    const root = document.getElementById('app');
    if (!root) return;
    root.innerHTML = '';
    root.appendChild(createSidebar());
    root.appendChild(createTopNav());
    const content = document.createElement('main');
    content.className = 'main-content';
    switch (APP_STATE.currentPage) {
        case 'home': content.appendChild(renderHome()); break;
        case 'assignment': content.appendChild(renderAssignment()); break;
        case 'about': content.appendChild(renderAbout()); break;
        case 'contact': content.appendChild(renderContact()); break;
        default: content.appendChild(renderHome());
    }
    root.appendChild(content);
};

// Startup
document.addEventListener('DOMContentLoaded', () => {
    injectStyles();
    renderApp();
});

// Global Navigation
window.navigateTo = navigateTo;
