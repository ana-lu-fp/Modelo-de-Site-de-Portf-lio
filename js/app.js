
const WHATSAPP_CLINICA = "5541998887766";

const PROCEDIMENTOS = [
    {
        id: 1,
        titulo: "Psicoterapia Individual",
        categoria: "Individual",
        modalidade: "Presencial & Online",
        duracao: "Sessões de 50 min",
        imagem: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=700&q=85",
        descricao: "Acompanhamento contínuo voltado ao autoconhecimento, fortalecimento da autoestima, regulação emocional e elaboração de conflitos pessoais."
    },
    {
        id: 2,
        titulo: "Manejo de Ansiedade e Estresse",
        categoria: "Individual",
        modalidade: "Foco Clínico",
        duracao: "Sessões de 50 min",
        imagem: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=700&q=85",
        descricao: "Intervenções baseadas na Terapia Cognitivo-Comportamental para identificar gatilhos de ansiedade, reduzir crises e restaurar o equilíbrio."
    },
    {
        id: 3,
        titulo: "Terapia de Casal",
        categoria: "Casal & Família",
        modalidade: "Presencial & Online",
        duracao: "Sessões de 60 min",
        imagem: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=700&q=85",
        descricao: "Espaço acolhedor de mediação para aprimorar a comunicação afetiva, superar crises conjugais e fortalecer vínculos com respeito."
    },
    {
        id: 4,
        titulo: "Orientação Vocacional e Carreira",
        categoria: "Avaliação & Carreira",
        modalidade: "Protocolo Estruturado",
        duracao: "8 a 10 encontros",
        imagem: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&q=85",
        descricao: "Suporte especializado para primeira escolha profissional, transição de carreira, prevenção de burnout e alinhamento de propósito."
    },
    {
        id: 5,
        titulo: "Terapia Familiar Sistêmica",
        categoria: "Casal & Família",
        modalidade: "Presencial",
        duracao: "Sessões de 60 min",
        imagem: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=700&q=85",
        descricao: "Atendimento conjunto para reorganizar dinâmicas familiares, melhorar o diálogo entre gerações e apoiar momentos de transição."
    },
    {
        id: 6,
        titulo: "Avaliação Psicológica",
        categoria: "Avaliação & Carreira",
        modalidade: "Presencial",
        duracao: "Laudo Técnico",
        imagem: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=700&q=85",
        descricao: "Processo técnico com entrevistas e instrumentos validados pelo CFP para fins clínicos, pré-cirúrgicos ou orientação terapêutica."
    },
    {
        id: 7,
        titulo: "Plantão de Acolhimento Emocional",
        categoria: "Individual",
        modalidade: "Sessão Pontual",
        duracao: "Sessão de 50 min",
        imagem: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=700&q=85",
        descricao: "Escuta imediata e qualificada para momentos agudos de angústia, luto recente, separações ou tomadas de decisão urgentes."
    },
    {
        id: 8,
        titulo: "Psicoterapia Online",
        categoria: "Individual",
        modalidade: "Brasil & Exterior",
        duracao: "Sessões de 50 min",
        imagem: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?auto=format&fit=crop&w=700&q=85",
        descricao: "Atendimento por videochamada criptografada com a mesma ética, profundidade e sigilo do consultório, onde você estiver."
    }
];

let mostrandoTodos = false;
let categoriaAtual = "Todos";

function renderProcedimentos() {
    const grid = document.getElementById("proceduresGrid");
    if (!grid) return;

    let lista = PROCEDIMENTOS;
    if (mostrandoTodos && categoriaAtual !== "Todos") {
        lista = PROCEDIMENTOS.filter(p => p.categoria === categoriaAtual);
    } else if (!mostrandoTodos) {
        lista = PROCEDIMENTOS.slice(0, 3);
    }

    grid.innerHTML = lista.map(proc => `
        <article class="proc-card">
            <div class="proc-img-box">
                <img src="${proc.imagem}" alt="${proc.titulo}">
                <span class="proc-modality">${proc.modalidade}</span>
            </div>
            <div class="proc-body">
                <div>
                    <h3>${proc.titulo}</h3>
                    <p>${proc.descricao}</p>
                </div>
                <div>
                    <div class="proc-meta">
                        <span><i data-lucide="clock" style="width:14px; height:14px; vertical-align:-2px;"></i> ${proc.duracao}</span>
                        <span>${proc.categoria}</span>
                    </div>
                    <button class="btn-schedule-card interactive-btn" onclick="selecionarProcedimento('${proc.titulo}')">
                        <i data-lucide="calendar-plus" style="width:17px; height:17px;"></i>
                        <span>Agendar este procedimento</span>
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    if (window.lucide) window.lucide.createIcons();
    bindTouchFeedback();
}

function verTodosProcedimentos(forcarAbrir = false) {
    const filterBar = document.getElementById("filterBar");
    const btnText = document.getElementById("btnVerTodosText");
    const secaoProc = document.getElementById("procedimentos");

    if (forcarAbrir) {
        mostrandoTodos = true;
    } else {
        mostrandoTodos = !mostrandoTodos;
    }

    if (mostrandoTodos) {
        if (filterBar) filterBar.style.display = "flex";
        if (btnText) btnText.innerText = "Mostrar destaques (3)";
    } else {
        categoriaAtual = "Todos";
        if (filterBar) filterBar.style.display = "none";
        if (btnText) btnText.innerText = `Ver todos (${PROCEDIMENTOS.length})`;
    }

    renderProcedimentos();

    if (forcarAbrir && secaoProc) {
        secaoProc.scrollIntoView({ behavior: "smooth" });
    }
}

function filtrarProcedimentos(categoria, btnEl) {
    categoriaAtual = categoria;
    document.querySelectorAll(".filter-pill").forEach(btn => btn.classList.remove("active"));
    if (btnEl) btnEl.classList.add("active");
    renderProcedimentos();
}

function selecionarProcedimento(nomeProcedimento) {
    const select = document.getElementById("pacProcedimento");
    if (select) {
        select.value = nomeProcedimento;
    }
    navegarPara("agendamento");
}

function navegarPara(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        atualizarAbaAtiva(sectionId);
    }
}

function atualizarAbaAtiva(sectionId) {
    document.querySelectorAll("#desktopNav a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("data-target") === sectionId);
    });
}

function toggleMobileMenu() {
    const drawer = document.getElementById("mobileNavDrawer");
    if (drawer) drawer.classList.toggle("open");
}

function enviarAgendamentoWhatsApp(event) {
    event.preventDefault();
    const nome = document.getElementById("pacNome").value.trim();
    const procedimento = document.getElementById("pacProcedimento").value;
    const modalidade = document.getElementById("pacModalidade").value;
    const turno = document.getElementById("pacTurno").value.trim();

    const mensagem = `Olá, *Instituto Sereno Psicologia*! Gostaria de verificar horários disponíveis para atendimento:

` +
        `*Nome:* ${nome}
` +
        `*Procedimento:* ${procedimento}
` +
        `*Modalidade:* ${modalidade}
` +
        `*Preferência de horário:* ${turno}`;

    const url = `https://wa.me/${WHATSAPP_CLINICA}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
}

/* CARROSSEL DO CONSULTÓRIO */
let currentClinicSlide = 0;

function initCarouselDots() {
    const track = document.getElementById("clinicTrack");
    const dotsContainer = document.getElementById("carouselDots");
    if (!track || !dotsContainer) return;

    const total = track.children.length;
    dotsContainer.innerHTML = Array.from({ length: total }).map((_, idx) => `
        <button class="dot ${idx === 0 ? 'active' : ''}" onclick="goToClinicSlide(${idx})" aria-label="Slide ${idx + 1}"></button>
    `).join("");
}

function updateCarouselUI() {
    const track = document.getElementById("clinicTrack");
    const dots = document.querySelectorAll("#carouselDots .dot");
    if (!track) return;

    track.style.transform = `translateX(-${currentClinicSlide * 100}%)`;
    dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentClinicSlide);
    });
}

function moveClinicSlide(step) {
    const track = document.getElementById("clinicTrack");
    if (!track) return;
    const total = track.children.length;
    currentClinicSlide = (currentClinicSlide + step + total) % total;
    updateCarouselUI();
}

function goToClinicSlide(index) {
    currentClinicSlide = index;
    updateCarouselUI();
}

/* FEEDBACK TÁTIL NOS BOTÕES PARA DISPOSITIVOS TOUCH (CELULAR / TABLET) */
function bindTouchFeedback() {
    document.querySelectorAll(".interactive-btn").forEach(btn => {
        if (btn.dataset.touchBound) return;
        btn.dataset.touchBound = "true";
        btn.addEventListener("touchstart", () => btn.classList.add("is-touched"), { passive: true });
        btn.addEventListener("touchend", () => setTimeout(() => btn.classList.remove("is-touched"), 180), { passive: true });
    });
}

/* DESTACA AUTOMATICAMENTE A ABA ATIVA DURANTE A ROLAGEM */
function initScrollSpy() {
    const sections = ["inicio", "sobre", "procedimentos", "consultorio", "feedbacks", "agendamento"];
    window.addEventListener("scroll", () => {
        const scrollPos = window.scrollY + 140;
        for (const id of sections) {
            const sec = document.getElementById(id);
            if (sec && scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
                atualizarAbaAtiva(id);
                break;
            }
        }
    }, { passive: true });
}

/* ANIMAÇÃO DE REVELAÇÃO NO SCROLL */
function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
    renderProcedimentos();
    initCarouselDots();
    initScrollReveal();
    initScrollSpy();
    bindTouchFeedback();
    if (window.lucide) window.lucide.createIcons();
    setInterval(() => moveClinicSlide(1), 6000);
});
