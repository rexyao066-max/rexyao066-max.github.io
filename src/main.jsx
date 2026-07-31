import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUpRight, ArrowLeft, Mail, Phone, ExternalLink, Award } from 'lucide-react'
import './styles.css'
import { cases, projectCategories } from './cases'

const abilities = [
  { no:'壹', en:'BUSINESS INSIGHT', title:'商业分析与增长', desc:'极强的数据敏感性结合对视觉锚点的捕捉，让我不但能看懂数据变动，更能识别不同视觉信号组合与数据变化之间的因果关系。通过精准把控视觉锚点，撬动点击、转化与销售等核心指标的连锁反应，从而拿到行业顶级的数据结果。', tags:['数据敏感','视觉锚点'] },
  { no:'贰', en:'PROBLEM OWNERSHIP', title:'复杂问题拆解与攻坚', desc:'多年创业、战略咨询与 AI 工作流落地经历，让我习惯在信息不完整、资源有限和目标变化的情况下快速找到关键矛盾。能够把复杂问题拆成可验证的节点，优先解决决定结果的核心瓶颈，并通过测试、数据和异常复盘持续缩小问题范围，最终形成稳定、可复用的解决方案。', tags:['关键矛盾','攻坚闭环'] },
  { no:'叁', en:'VISUAL CRAFT', title:'视觉创意与内容审美', desc:'长期负责品牌定位、电商视觉与 AI 视频内容，让我不仅关注画面是否好看，更关注视觉能否准确传递卖点、建立信任并推动转化。能够从人群偏好、平台调性、镜头节奏与内容情绪中提炼视觉锚点，在保证审美与一致性的同时，让创意真正服务核心数据结果。', tags:['审美判断','转化表达'] },
  { no:'肆', en:'AI INTEGRATION', title:'AI 技术整合和自动化', desc:'多年电商实战与多项目 AI 落地经历，让我对电商全链路的 AI 化运作和问题解决形成了坚实的底层框架。熟悉主流模型的能力与边界，能够根据具体任务快速判断所需 AI 能力，迅速搭建最小可行方案，以最低成本完成验证，并进一步沉淀为可落地、可复用的企业能力。', tags:['模型边界','自动化落地'] },
  { no:'伍', en:'LEARNING TRANSFER', title:'持续学习与场景迁移', desc:'长期横跨金融、电商、品牌咨询、视觉内容与 AI 自动化的经历，使我能够快速理解陌生领域的底层逻辑。面对新模型、新平台和新方法，我不会停留在工具学习，而是先判断能力边界、成本结构与适用场景，再把有效方法迁移到真实业务中，迅速形成可验证、可复制的新能力。', tags:['快速判断','跨域迁移'] },
  { no:'陆', en:'TEAM DELIVERY', title:'团队领导与结果交付', desc:'多次创业、团队管理、战略咨询与 AI 项目交付经历，让我能够在业务、创意、技术和客户之间建立清晰的共同目标。既能判断优先级、拆解任务、控制质量与进度，也能在关键节点亲自下场解决问题，通过明确标准、快速反馈和复盘机制，把分散能力组织成稳定交付与持续迭代的结果。', tags:['团队领导','结果交付'] },
]

const toolGroups = [
  { no:'01', en:'AGENT & WORKFLOW', title:'Agent 与工作流', note:'把模型、工具与业务节点编排成可验证、可复用的自动化流程。', skills:[
    { label:'n8n 工作流设计', en:'N8N WORKFLOW DESIGN', score:95 },
    { label:'API 与多模型集成', en:'API & MODEL ORCHESTRATION', score:93 },
    { label:'Prompt 与行为边界', en:'PROMPT & GUARDRAILS', score:92 },
    { label:'异常兜底与人工审核', en:'FALLBACK & HUMAN REVIEW', score:90 },
  ]},
  { no:'02', en:'MODELS & MULTIMODAL', title:'模型与多模态', note:'根据任务、成本和质量要求判断模型边界，并完成最优组合调用。', skills:[
    { label:'主流大模型应用', en:'LLM APPLICATION', score:94 },
    { label:'AI 图像生成与精修', en:'IMAGE GENERATION', score:93 },
    { label:'AI 视频与人物一致性', en:'VIDEO CONSISTENCY', score:95 },
    { label:'ComfyUI / LTX 本地部署', en:'LOCAL GENERATION STACK', score:91 },
  ]},
  { no:'03', en:'CONTENT PRODUCTION', title:'影视与内容制作', note:'从内容拆解到成片交付，让视觉质量、平台调性与传播结果保持一致。', skills:[
    { label:'脚本与内容拆解', en:'SCRIPT DECONSTRUCTION', score:93 },
    { label:'分镜与镜头语言', en:'STORYBOARD & CAMERA', score:92 },
    { label:'视觉审美与成片把控', en:'VISUAL DIRECTION', score:95 },
    { label:'配音、剪辑与数字人', en:'VOICE, EDIT & AVATAR', score:90 },
  ]},
  { no:'04', en:'E-COMMERCE GROWTH', title:'电商全流程', note:'连接市场、人群、视觉、投放与复购，对核心经营数据直接负责。', skills:[
    { label:'商业分析与用户洞察', en:'BUSINESS & USER INSIGHT', score:97 },
    { label:'产品定位与视觉转化', en:'POSITIONING & VISUAL CVR', score:96 },
    { label:'投放、增长与转化优化', en:'MEDIA & CONVERSION', score:95 },
    { label:'老客运营与复购体系', en:'RETENTION & REPURCHASE', score:93 },
  ]},
  { no:'05', en:'DATA & DELIVERY', title:'数据与项目交付', note:'用指标、质量标准和复盘机制，推动跨团队方案稳定落地。', skills:[
    { label:'数据分析与效果评测', en:'DATA & EVALUATION', score:95 },
    { label:'复杂问题拆解与攻坚', en:'PROBLEM OWNERSHIP', score:96 },
    { label:'项目推进与跨团队协同', en:'PROJECT DELIVERY', score:92 },
    { label:'团队领导与结果交付', en:'TEAM LEADERSHIP', score:90 },
  ]},
]

const skillTrees = [
  { no:'01', en:'BUSINESS SKILL TREE', title:'商业技能树', note:'从市场判断到经营结果，把商业洞察、视觉转化与增长动作连成一条业务链。', skills:[
    { label:'商业分析与洞察', en:'BUSINESS ANALYSIS & INSIGHT', score:97 },
    { label:'品牌战略与定位', en:'BRAND STRATEGY & POSITIONING', score:95 },
    { label:'用户、人群与内容策略', en:'AUDIENCE & CONTENT STRATEGY', score:94 },
    { label:'电商增长与转化', en:'E-COMMERCE GROWTH & CVR', score:96 },
    { label:'付费投放与投产优化', en:'PAID MEDIA & ROAS OPTIMIZATION', score:94 },
    { label:'老客复购与留存运营', en:'RETENTION & REPURCHASE', score:93 },
  ]},
  { no:'02', en:'AI SKILL TREE', title:'AI 技能树', note:'熟悉主流模型、开发协作与工作流编排，能从最小可行验证走向稳定落地。', skills:[
    { label:'n8n 工作流搭建', en:'N8N WORKFLOW ORCHESTRATION', score:95 },
    { label:'Midjourney（MJ）', en:'MIDJOURNEY IMAGE CONCEPTING', score:91 },
    { label:'GPT / Gemini / Grok', en:'LLM APPLICATION & API', score:94 },
    { label:'Codex / Claude Code', en:'AI CODING & AGENT COLLABORATION', score:90 },
    { label:'即梦 / 可灵', en:'AI VIDEO GENERATION', score:92 },
    { label:'ComfyUI', en:'NODE-BASED IMAGE WORKFLOW', score:93 },
    { label:'混元', en:'HUNYUAN MULTIMODAL APPLICATION', score:90 },
    { label:'LTX-2.3', en:'LOCAL VIDEO GENERATION', score:94 },
  ]},
  { no:'03', en:'DESIGN SKILL TREE', title:'设计技能树', note:'让视觉不止停留在审美，而是承担定位、表达、信任建立与转化任务。', skills:[
    { label:'Photoshop', en:'IMAGE RETOUCHING & COMPOSITING', score:88 },
    { label:'品牌视觉与产品定位', en:'BRAND VISUAL SYSTEM', score:95 },
    { label:'视觉锚点与转化表达', en:'VISUAL ANCHOR & CONVERSION', score:96 },
    { label:'详情页与信息层级', en:'E-COMMERCE PAGE & HIERARCHY', score:93 },
    { label:'AI 图像精修与一致性', en:'AI IMAGE REFINEMENT', score:92 },
  ]},
  { no:'04', en:'FILM & MOTION SKILL TREE', title:'影视动画技能树', note:'从文字、分镜到成片交付，控制叙事节奏、镜头语言与最终呈现质量。', skills:[
    { label:'剪映', en:'EDITING & DELIVERY', score:88 },
    { label:'脚本拆解与撰写', en:'SCRIPT DECONSTRUCTION & WRITING', score:93 },
    { label:'分镜制作', en:'STORYBOARD DESIGN', score:92 },
    { label:'镜头语言与运镜', en:'CAMERA LANGUAGE & MOTION', score:90 },
    { label:'数字人、配音与口播', en:'AVATAR, VOICE & TALKING HEAD', score:90 },
    { label:'后期剪辑与质量控制', en:'POST-PRODUCTION QA', score:91 },
  ]},
  { no:'05', en:'CORE WORK SKILL TREE', title:'常规技能树', note:'支撑跨团队项目推进的基础能力：数据、文档、沟通、协作与结果交付。', skills:[
    { label:'英语', en:'ENGLISH READING & COMMUNICATION', score:76 },
    { label:'Excel', en:'SPREADSHEET & DATA ANALYSIS', score:88 },
    { label:'Word / PowerPoint', en:'DOCUMENTATION & PRESENTATION', score:90 },
    { label:'数据分析与效果评测', en:'DATA REVIEW & EVALUATION', score:95 },
    { label:'财务与风险分析', en:'FINANCIAL & RISK ANALYSIS', score:90 },
    { label:'项目管理与进度控制', en:'PROJECT MANAGEMENT', score:92 },
    { label:'团队协作与跨部门推进', en:'TEAMWORK & CROSS-FUNCTIONAL DELIVERY', score:90 },
    { label:'客户沟通与方案汇报', en:'CLIENT COMMUNICATION & PRESENTATION', score:88 },
  ]},
]
const expandedSkillTrees = [
  { no:'01', en:'BUSINESS SKILL TREE', title:'商业技能树', note:'从市场判断到经营结果，把商业洞察、视觉转化与增长动作连成一条业务链。', skills:[
    { label:'市场分析', en:'MARKET ANALYSIS', score:94 },
    { label:'商业分析与洞察', en:'BUSINESS ANALYSIS & INSIGHT', score:97 },
    { label:'品牌战略', en:'BRAND STRATEGY', score:95 },
    { label:'品牌定位', en:'BRAND POSITIONING', score:95 },
    { label:'产品定位与选品', en:'PRODUCT POSITIONING & SELECTION', score:94 },
    { label:'用户画像与人群洞察', en:'AUDIENCE PROFILING', score:94 },
    { label:'内容策略', en:'CONTENT STRATEGY', score:93 },
    { label:'视觉锚点与转化', en:'VISUAL ANCHOR & CONVERSION', score:96 },
    { label:'电商增长与转化', en:'E-COMMERCE GROWTH & CVR', score:96 },
    { label:'付费投放与投产优化', en:'PAID MEDIA & ROAS', score:94 },
    { label:'老客复购与留存运营', en:'RETENTION & REPURCHASE', score:93 },
  ]},
  { no:'02', en:'AI SKILL TREE', title:'AI 技能树', note:'从模型选择到工作流落地，覆盖生成、编排、成本控制与复杂内容一致性。', skills:[
    { label:'n8n 工作流搭建', en:'N8N WORKFLOW ORCHESTRATION', score:95 },
    { label:'API 授权与接口调用', en:'API AUTHORIZATION & CALLING', score:92 },
    { label:'Prompt 设计', en:'PROMPT DESIGN', score:93 },
    { label:'模型行为边界', en:'MODEL GUARDRAILS', score:92 },
    { label:'Token 成本控制', en:'TOKEN COST CONTROL', score:91 },
    { label:'飞书自动化', en:'FEISHU AUTOMATION', score:90 },
    { label:'外网映射与服务连通', en:'NETWORK MAPPING & CONNECTIVITY', score:88 },
    { label:'GPT', en:'LLM APPLICATION & API', score:94 },
    { label:'Gemini', en:'MULTIMODAL MODEL APPLICATION', score:94 },
    { label:'Grok', en:'AI VIDEO & CREATIVE APPLICATION', score:94 },
    { label:'Codex', en:'AI CODING ASSISTANT', score:90 },
    { label:'Claude Code', en:'AGENTIC CODING WORKFLOW', score:90 },
    { label:'Midjourney（MJ）', en:'MIDJOURNEY IMAGE CONCEPTING', score:91 },
    { label:'即梦', en:'JIMENG VIDEO GENERATION', score:92 },
    { label:'可灵', en:'KLING VIDEO GENERATION', score:90 },
    { label:'ComfyUI', en:'NODE-BASED IMAGE WORKFLOW', score:93 },
    { label:'混元', en:'HUNYUAN MULTIMODAL APPLICATION', score:90 },
    { label:'LTX-2.3', en:'LOCAL VIDEO GENERATION', score:94 },
    { label:'AI 换脸', en:'AI FACE SWAP', score:93 },
    { label:'人物一致性', en:'CHARACTER CONSISTENCY', score:95 },
    { label:'场景一致性', en:'SCENE CONSISTENCY', score:92 },
    { label:'产品一致性', en:'PRODUCT CONSISTENCY', score:93 },
    { label:'多人语音克隆', en:'MULTI-SPEAKER VOICE CLONING', score:88 },
    { label:'动作迁移', en:'MOTION TRANSFER', score:90 },
    { label:'LOGO 迁移', en:'LOGO TRANSFER', score:89 },
    { label:'换装', en:'AI VIRTUAL TRY-ON', score:91 },
  ]},
  { no:'03', en:'DESIGN SKILL TREE', title:'设计技能树', note:'让视觉不止停留在审美，而是承担定位、表达、信任建立与转化任务。', skills:[
    { label:'Photoshop', en:'IMAGE RETOUCHING & COMPOSITING', score:88 },
    { label:'品牌视觉系统', en:'BRAND VISUAL SYSTEM', score:94 },
    { label:'产品视觉定位', en:'PRODUCT VISUAL POSITIONING', score:95 },
    { label:'视觉锚点提炼', en:'VISUAL ANCHOR EXTRACTION', score:96 },
    { label:'详情页设计', en:'E-COMMERCE DETAIL PAGE', score:92 },
    { label:'信息层级', en:'INFORMATION HIERARCHY', score:91 },
    { label:'版式与构图', en:'LAYOUT & COMPOSITION', score:90 },
    { label:'色彩与字体判断', en:'COLOR & TYPOGRAPHY', score:90 },
    { label:'AI 图像精修', en:'AI IMAGE REFINEMENT', score:92 },
    { label:'素材一致性把控', en:'ASSET CONSISTENCY CONTROL', score:93 },
  ]},
  { no:'04', en:'FILM & MOTION SKILL TREE', title:'影视动画技能树', note:'从文字、分镜到成片交付，控制叙事节奏、镜头语言与最终呈现质量。', skills:[
    { label:'剪映', en:'EDITING & DELIVERY', score:88 },
    { label:'脚本拆解', en:'SCRIPT DECONSTRUCTION', score:93 },
    { label:'脚本撰写', en:'SCRIPT WRITING', score:91 },
    { label:'分镜制作', en:'STORYBOARD DESIGN', score:92 },
    { label:'镜头语言', en:'CAMERA LANGUAGE', score:90 },
    { label:'运镜设计', en:'CAMERA MOTION DESIGN', score:88 },
    { label:'口播视频拆解', en:'TALKING-HEAD DECONSTRUCTION', score:92 },
    { label:'数字人制作', en:'DIGITAL HUMAN PRODUCTION', score:90 },
    { label:'多人配音与音色控制', en:'MULTI-VOICE AUDIO CONTROL', score:88 },
    { label:'后期剪辑与质量控制', en:'POST-PRODUCTION QA', score:91 },
  ]},
  { no:'05', en:'CORE WORK SKILL TREE', title:'常规技能树', note:'支撑跨团队项目推进的基础能力：数据、文档、沟通、协作与结果交付。', skills:[
    { label:'英语阅读', en:'ENGLISH READING', score:78 },
    { label:'英语沟通', en:'ENGLISH COMMUNICATION', score:74 },
    { label:'Excel 数据处理', en:'EXCEL DATA HANDLING', score:88 },
    { label:'Excel 效果分析', en:'EXCEL PERFORMANCE ANALYSIS', score:88 },
    { label:'Word 文档整理', en:'WORD DOCUMENTATION', score:90 },
    { label:'PowerPoint 方案汇报', en:'POWERPOINT PRESENTATION', score:89 },
    { label:'数据分析与效果评测', en:'DATA REVIEW & EVALUATION', score:95 },
    { label:'财务与风险分析', en:'FINANCIAL & RISK ANALYSIS', score:90 },
    { label:'项目管理与进度控制', en:'PROJECT MANAGEMENT', score:92 },
    { label:'团队协作与跨部门推进', en:'TEAMWORK & CROSS-FUNCTIONAL DELIVERY', score:90 },
    { label:'客户沟通与方案汇报', en:'CLIENT COMMUNICATION & PRESENTATION', score:88 },
  ]},
]
const radarProfile = {"eyebrow":"CAPABILITY MATRIX / RESUME EVIDENCE","title":"六维能力画像","note":"基于项目经历与可验证成果的简历证据评分，非心理测评。","abilities":[{"label":"商业分析与洞察","en":"BUSINESS ANALYSIS","score":97},{"label":"问题攻坚与解决","en":"PROBLEM OWNERSHIP","score":96},{"label":"视觉创意与审美","en":"VISUAL CRAFT","score":95},{"label":"AI 技术整合","en":"AI INTEGRATION","score":93},{"label":"持续学习与迁移","en":"LEARNING AGILITY","score":92},{"label":"团队执行与领导","en":"TEAM DELIVERY & LEADERSHIP","score":90}]}

function getProjectId(){
  const match=window.location.hash.match(/^#\/project\/([^/]+)$/)
  return match?decodeURIComponent(match[1]):null
}

function App(){
  const [projectId,setProjectId]=useState(getProjectId)
  useEffect(()=>{
    const syncRoute=()=>setProjectId(getProjectId())
    window.addEventListener('hashchange',syncRoute)
    return()=>window.removeEventListener('hashchange',syncRoute)
  },[])
  useEffect(()=>{
    const nodes=document.querySelectorAll('[data-reveal]')
    const ob=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('show')),{threshold:.08})
    nodes.forEach(n=>ob.observe(n)); return()=>ob.disconnect()
  },[projectId])
  useEffect(()=>{
    if(projectId)return
    const root=document.documentElement
    const nav=document.querySelector('.nav')
    const navLinks=[...document.querySelectorAll('.navLinks a')]
    const sections=[...document.querySelectorAll('main > .section[id], main > .contact[id]')]
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer=window.matchMedia('(pointer: fine)').matches
    let frame=0
    root.classList.add('motion-ready')
    const updateScroll=()=>{
      const scrollTop=window.scrollY
      const scrollRange=Math.max(document.documentElement.scrollHeight-window.innerHeight,1)
      root.style.setProperty('--page-progress',`${scrollTop/scrollRange}`)
      root.style.setProperty('--portrait-y',`${reducedMotion?0:Math.min(scrollTop*.025,34)}px`)
      nav?.classList.toggle('is-scrolled',scrollTop>24)
      frame=0
    }
    const onScroll=()=>{if(!frame)frame=requestAnimationFrame(updateScroll)}
    const onPointerMove=event=>{
      if(!finePointer||reducedMotion)return
      root.style.setProperty('--portrait-x',`${(event.clientX/window.innerWidth-.5)*10}px`)
      root.style.setProperty('--portrait-pointer-y',`${(event.clientY/window.innerHeight-.5)*6}px`)
    }
    const sectionObserver=new IntersectionObserver(entries=>{
      const visible=entries.filter(entry=>entry.isIntersecting).sort((first,second)=>second.intersectionRatio-first.intersectionRatio)[0]
      if(!visible)return
      navLinks.forEach(link=>link.classList.toggle('is-active',link.getAttribute('href')===`#${visible.target.id}`))
    },{rootMargin:'-28% 0px -58%',threshold:[0,.2,.45]})
    sections.forEach(section=>sectionObserver.observe(section))
    updateScroll()
    window.addEventListener('scroll',onScroll,{passive:true})
    window.addEventListener('pointermove',onPointerMove,{passive:true})
    return()=>{
      if(frame)cancelAnimationFrame(frame)
      sectionObserver.disconnect()
      window.removeEventListener('scroll',onScroll)
      window.removeEventListener('pointermove',onPointerMove)
      root.classList.remove('motion-ready')
      root.style.removeProperty('--page-progress')
      root.style.removeProperty('--portrait-y')
      root.style.removeProperty('--portrait-x')
      root.style.removeProperty('--portrait-pointer-y')
    }
  },[projectId])
  const project=cases.find(c=>c.id===projectId)
  if(project)return <ProjectPage project={project}/>

  return <main>
    <div className="globalGrain" aria-hidden="true"/><img className="globalPortrait" src="/assets/portrait-hd.png" alt="" aria-hidden="true"/><div className="globalPortraitShade" aria-hidden="true"/>
    <nav className="nav shell"><span className="navSpacer" aria-hidden="true"/><div className="navLinks"><a href="#profile"><span className="navNumeral">壹</span><span className="navLabel">簡介</span></a><a href="#abilities"><span className="navNumeral">貳</span><span className="navLabel">能力</span></a><a href="#experience"><span className="navNumeral">參</span><span className="navLabel">項目</span></a><a href="#tools"><span className="navNumeral">肆</span><span className="navLabel">技能</span></a><a href="#education"><span className="navNumeral">伍</span><span className="navLabel">學識</span></a><a href="#awards"><span className="navNumeral">陆</span><span className="navLabel">奖项</span></a></div><a className="contactButton" href="#contact">CONTACT <ArrowUpRight size={15}/></a></nav>

    <section className="hero" id="home">
      <div className="heroCopy">
        <h1 className="heroMotto" data-reveal><img src="/assets/motto-brush.png" alt="闻时代低语 算趋势潮汐"/></h1>
        <p className="intro" data-reveal>20 年跨金融、品牌、电商与 AI 实战，把商业洞察、视觉创意与自动化能力转化为可验证结果。</p>
        <AbilityRadar/>
        <div className="heroStatus" data-reveal><span><b/>商业分析与增长洞察</span><span><b/>复杂问题拆解与攻坚</span><span><b/>视觉创意与内容审美</span><span><b/>AI 技术整合与自动化</span></div>
      </div>
    </section>

    <Section id="profile" no="01" kanji="私" en="PROFILE" title="个人简介" purpose="从商业洞察与问题攻坚出发，整合视觉创意、AI 技术与团队交付">
      <div className="profileGrid">
        <p className="brush" data-reveal>洞察业务<br/>构建系统</p>
        <div className="profileCopy" data-reveal>
          <div className="profileOpening">
            <span>PROFILE HIGHLIGHTS</span>
            <h3>20 年跨金融、品牌、电商与 AI 实战</h3>
            <p>把商业洞察、品牌战略、电商增长、视觉创意与 AI 自动化，转化为可验证、可交付的业务结果。</p>
            <div className="profileOpeningStats">
              <Stat n="100" u="+" t="服务 TOP 级头部商家，提供品牌与增长战略咨询"/>
              <Stat n="200" u="万" t="独立从 0 到 1 创立 OLOLA，首年销售额"/>
              <Stat n="1.5" u="亿" t="主导自然之名品牌战略与增长项目，品牌同期年销售额"/>
              <Stat n="60" u="亿+" t="主导松下电器年框战略咨询，客户同期年销售额"/>
            </div>
          </div>
          <p className="lead">我擅长从商业目标出发，识别高价值机会，并把模糊、复杂的问题拆成可验证、可交付的解决方案。</p>
          <p>面对品牌、内容、电商与 AI 应用场景，我会从用户、人群、平台机制和数据结果中定位关键矛盾，确定优先级，推动方案从判断、PoC 到上线复盘。</p>
          <p>我的复合优势是把商业洞察、问题攻坚、视觉创意与 AI 技术整合在同一套工作方式中：既能进入业务现场，也能搭建自动化流程、把控内容质量，并协调团队把结果稳定交付。</p>
          <div className="profileMeta">
            <div><span>比起传统程序员</span><strong>我理解品牌、内容、用户与增长，不只判断技术能不能做，也判断为什么做、先做什么、结果如何衡量。</strong></div>
            <div><span>比起 AI 工具使用者</span><strong>我能把模型接入真实流程，并用视觉、影视与电商经验控制内容质量、平台调性和转化效果。</strong></div>
            <div><span>比起传统战略顾问、运营</span><strong>我不仅提出策略，还能拆流程、做原型、搭工作流、处理异常，并推动跨团队上线与复盘。</strong></div>
          </div>
        </div>
      </div>
    </Section>

    <Section id="abilities" no="02" kanji="能" en="ABILITIES" title="核心能力" purpose="六维核心优势：从商业洞察与问题攻坚，到视觉创意、AI 整合和团队交付">
      <div className="abilityGrid">{abilities.map(a=><article className="ability" key={a.no} data-reveal><div className="abilityTop"><span>{a.no}</span><ArrowUpRight size={20}/></div><p>{a.en}</p><h3>{a.title}</h3><div className="abilityDesc">{a.desc}</div><ul>{a.tags.map(t=><li key={t}>{t}</li>)}</ul></article>)}</div>
    </Section>

    <Section id="experience" no="03" kanji="事" en="PROJECTS" title="工作与项目" purpose="经历如何沉淀成案例，能力如何变成结果">
      <div className="timeline" data-reveal><div><span>2021 — NOW</span><strong>AI 应用与工作流</strong><p>把内容生产、视频制作与跨语种运营转化为可复用流程。</p></div><div><span>2014 — 2020</span><strong>品牌战略与电商增长</strong><p>深入用户、内容、投放与转化一线，以业务结果检验策略。</p></div><div><span>2007 — 2014</span><strong>金融与数据分析</strong><p>形成严谨的数据意识、风险判断与复杂流程管理基础。</p></div></div>
      <div className="projectGroups">{projectCategories.map(category=>{const items=cases.filter(c=>c.category===category.key);return <section className="projectGroup" key={category.key}><header className="projectGroupHead" data-reveal><div className="projectGroupIndex"><span>{category.no}</span><small>{category.en}</small></div><div className="projectGroupCopy"><h3>{category.title}</h3><p>{category.desc}</p></div></header><div className="caseGrid">{items.map(c=><ProjectCard project={c} category={category} key={c.id}/>)}</div></section>})}</div>
    </Section>

    <Section id="tools" no="04" kanji="器" en="TOOLS" title="技能与工具" purpose="五棵技能树：商业、AI、设计、影视动画与通用项目能力">
      <div className="toolGroupList">{expandedSkillTrees.map((group,index)=><ToolGroup group={group} index={index} key={group.no}/>)}</div>
    </Section>

    <Section id="education" no="05" kanji="学" en="EDUCATION" title="教育经历" purpose="知识从哪里来，以及我如何持续进化">
      <div className="educationGrid"><article data-reveal><span>FORMAL EDUCATION · 2007 — 2011</span><h3>金融本科</h3><p>华文外国语学院。金融训练建立了数据分析、风险判断与企业经营理解的基础。</p><small>FINANCE / DATA / RISK</small></article><article data-reveal><span>DESIGN & BUSINESS · 2012 — 2021</span><h3>视觉与商业研修</h3><p>达内视觉设计培训与混沌大学研习社，持续补充视觉表达、第一性原理与商业案例方法。</p><small>DESIGN → STRATEGY → BUSINESS</small></article><article data-reveal><span>AI PRACTICE · 2021 — NOW</span><h3>AI 应用持续实践</h3><p>持续研究多模态内容、自动化工作流与 AI 编程协作，并在真实项目中完成验证与迭代。</p><small>LEARN → BUILD → MEASURE → ITERATE</small></article></div>
    </Section>

    <Section id="awards" no="06" kanji="奖" en="AWARDS" title="奖项" purpose="个人奖项与专业认可">
      <div className="awardLayout" data-reveal>
        <article className="awardCard">
          <div className="awardMark" aria-hidden="true"><Award size={22}/></div>
          <span>PROFESSIONAL AWARD</span>
          <h3>上海市银行国际收支数据统计一等奖</h3>
          <p>连续 2 年获得上海市银行国际收支数据统计一等奖。</p>
          <small>DATA STATISTICS / BANKING</small>
        </article>
      </div>
    </Section>

    <section className="contact" id="contact"><div className="shell contactInner"><p className="brush" data-reveal>共创一事</p><h2 data-reveal>LET'S BUILD<br/><em>WHAT COMPOUNDS.</em></h2><p data-reveal>如果你正在寻找能连接业务、产品、技术与内容的 AI 实践者，欢迎交流具体场景。</p><div className="contactLinks" data-reveal><a href="mailto:63159509@qq.com"><Mail/> 63159509@qq.com</a><a href="tel:13818896401"><Phone/> +86 138 1889 6401</a></div><footer><span>© 2026 YAO PORTFOLIO</span><span>科技为器 · 人文为心 · 商业为果</span><a href="#home">BACK TO TOP ↑</a></footer></div></section>
  </main>
}

function RadarScore({item,index}){
  const [run,setRun]=useState(0)
  const [progress,setProgress]=useState(0)
  const rowRef=React.useRef(null)
  const replay=()=>setRun(current=>current+1)
  useEffect(()=>{
    const node=rowRef.current
    if(!node)return
    let started=false
    const start=()=>{if(started)return;started=true;setRun(1)}
    const check=()=>{const rect=node.getBoundingClientRect();if(rect.top<window.innerHeight*.92&&rect.bottom>0)start()}
    const observer=new IntersectionObserver(([entry])=>entry.isIntersecting&&start(),{threshold:.3})
    observer.observe(node)
    window.addEventListener('scroll',check,{passive:true})
    check()
    return()=>{observer.disconnect();window.removeEventListener('scroll',check)}
  },[])
  useEffect(()=>{
    if(!run){setProgress(0);return}
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setProgress(1);return}
    setProgress(0)
    let frame=0
    const delay=run===1?index*70:0
    const timer=window.setTimeout(()=>{
      const startedAt=performance.now()
      const duration=1500
      const update=now=>{
        const elapsed=Math.min((now-startedAt)/duration,1)
        setProgress(1-Math.pow(1-elapsed,4))
        if(elapsed<1)frame=requestAnimationFrame(update)
      }
      frame=requestAnimationFrame(update)
    },delay)
    return()=>{window.clearTimeout(timer);cancelAnimationFrame(frame)}
  },[run,index])
  return <div className="radarScore" ref={rowRef} onMouseEnter={replay}>
    <div><span>{item.label}</span><strong>{Math.round(item.score*progress)}</strong></div>
    <small>{item.en}</small>
    <i><b style={{transform:`scaleX(${item.score/100*progress})`}}/></i>
  </div>
}

function ToolSkillScore({skill,index}){
  const [run,setRun]=useState(0)
  const [progress,setProgress]=useState(0)
  const scoreRef=React.useRef(null)
  const replay=()=>setRun(current=>current+1)
  useEffect(()=>{
    const node=scoreRef.current
    if(!node)return
    let started=false
    const start=()=>{if(started)return;started=true;setRun(1)}
    const check=()=>{const rect=node.getBoundingClientRect();if(rect.top<window.innerHeight*.94&&rect.bottom>0)start()}
    const observer=new IntersectionObserver(([entry])=>entry.isIntersecting&&start(),{threshold:.1})
    observer.observe(node)
    window.addEventListener('scroll',check,{passive:true})
    check()
    return()=>{observer.disconnect();window.removeEventListener('scroll',check)}
  },[])
  useEffect(()=>{
    if(!run){setProgress(0);return}
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setProgress(1);return}
    setProgress(0)
    let frame=0
    const delay=run===1?index*55:0
    const timer=window.setTimeout(()=>{
      const startedAt=performance.now()
      const duration=1400
      const update=now=>{
        const elapsed=Math.min((now-startedAt)/duration,1)
        setProgress(1-Math.pow(1-elapsed,4))
        if(elapsed<1)frame=requestAnimationFrame(update)
      }
      frame=requestAnimationFrame(update)
    },delay)
    return()=>{window.clearTimeout(timer);cancelAnimationFrame(frame)}
  },[run,index])
  return <div className="toolSkillScore" ref={scoreRef} onMouseEnter={replay} onFocus={replay} tabIndex="0">
    <div><span>{skill.label}</span><strong>{Math.round(skill.score*progress)}</strong></div>
    <small>{skill.en}</small>
    <i><b style={{transform:`scaleX(${skill.score/100*progress})`}}/></i>
  </div>
}

function ToolGroup({group,index}){
  return <article className="toolGroup" data-reveal>
    <header className="toolGroupHead">
      <div className="toolGroupIndex"><span>{group.no}</span><small>{group.en}</small></div>
      <div className="toolGroupCopy"><h3>{group.title}</h3><p>{group.note}</p></div>
    </header>
    <div className="toolSkillGrid">{group.skills.map((skill,skillIndex)=><ToolSkillScore skill={skill} index={skillIndex} key={skill.label}/>)}</div>
  </article>
}

function AbilityRadar(){
  const [radarProgress,setRadarProgress]=useState(0)
  const radarRef=React.useRef(null)
  const radarFrame=React.useRef(0)
  const replayRadar=React.useCallback(()=>{
    cancelAnimationFrame(radarFrame.current)
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setRadarProgress(1);return}
    setRadarProgress(0)
    const startedAt=performance.now()
    const duration=1450
    const update=now=>{
      const progress=Math.min((now-startedAt)/duration,1)
      setRadarProgress(1-Math.pow(1-progress,4))
      if(progress<1)radarFrame.current=requestAnimationFrame(update)
    }
    radarFrame.current=requestAnimationFrame(update)
  },[])
  useEffect(()=>{
    const node=radarRef.current
    if(!node)return
    let started=false
    const start=()=>{if(started)return;started=true;replayRadar()}
    const check=()=>{const rect=node.getBoundingClientRect();if(rect.top<window.innerHeight*.92&&rect.bottom>0)start()}
    const observer=new IntersectionObserver(([entry])=>entry.isIntersecting&&start(),{threshold:.24})
    observer.observe(node)
    window.addEventListener('scroll',check,{passive:true})
    check()
    return()=>{observer.disconnect();window.removeEventListener('scroll',check);cancelAnimationFrame(radarFrame.current)}
  },[replayRadar])
  const size=440
  const center=size/2
  const radius=110
  const labelRadius=182
  const edgeInset=12
  const levels=[20,40,60,80,100]
  const point=(value,index,targetRadius=radius)=>{
    const angle=-Math.PI/2+(Math.PI*2*index/radarProfile.abilities.length)
    const distance=targetRadius*(value/100)
    return {x:center+Math.cos(angle)*distance,y:center+Math.sin(angle)*distance}
  }
  const polygon=values=>values.map((value,index)=>{const position=point(value,index);return `${position.x},${position.y}`}).join(' ')
  const scorePolygon=polygon(radarProfile.abilities.map(item=>item.score*radarProgress))
  const axisPolygon=polygon(radarProfile.abilities.map(()=>100))
  return <section className="abilityRadar" data-reveal aria-label={radarProfile.title}>
    <div className="radarChart" ref={radarRef} onMouseEnter={replayRadar}>
        <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${radarProfile.title}，${radarProfile.abilities.map(item=>`${item.label} ${item.score} 分`).join('；')}`}>
        {levels.map(level=><polygon className="radarRing" points={polygon(radarProfile.abilities.map(()=>level))} key={level}/>)}
        {radarProfile.abilities.map((item,index)=>{const axis=point(100,index);return <line className="radarAxis" x1={center} y1={center} x2={axis.x} y2={axis.y} key={item.en}/>})}
        <polygon className="radarFrame" points={axisPolygon}/>
        <polygon className="radarArea" points={scorePolygon}/>
        {radarProfile.abilities.map((item,index)=>{const dot=point(item.score*radarProgress,index);const label=point(100,index,labelRadius);const isLeft=label.x<center-12;const isRight=label.x>center+12;const labelX=isLeft?edgeInset:isRight?size-edgeInset:label.x;const anchor=isLeft?'start':isRight?'end':'middle';return <g key={item.en}><circle className="radarDotHalo" cx={dot.x} cy={dot.y} r="6"/><circle className="radarDot" cx={dot.x} cy={dot.y} r="2.3"/><text className="radarLabel" x={labelX} y={label.y} textAnchor={anchor} dominantBaseline="middle"><tspan>{item.label}</tspan><tspan className="radarLabelScore" dx="7">{Math.round(item.score*radarProgress)}</tspan></text></g>})}
      </svg>
    </div>
    <div className="radarCopy">
      <span>{radarProfile.eyebrow}</span>
      <h2>{radarProfile.title}</h2>
      <p>{radarProfile.note}</p>
      <div className="radarScores">{radarProfile.abilities.map((item,index)=><RadarScore item={item} index={index} key={item.en}/>)}</div>
    </div>
  </section>
}

function ProjectCard({project,category}){
  const cover=project.cardCover||project.cover||project.images[0]
  return <a className="caseCard" href={`#/project/${project.id}`} aria-label={`查看项目：${project.title}`} data-reveal>
    <div className={`caseImage ${project.id==='sjtu-2plus2'?'caseImageFull':''}`}>{cover?<img src={cover} alt={project.title}/>:<div className="caseFallback"><small>{category.en}</small><b>{project.title}</b></div>}<span>VIEW PROJECT <ExternalLink size={14}/></span></div>
    <div className="caseInfo"><div><small>{project.no} / {project.type}</small><h3>{project.title}</h3></div><strong>{project.result}</strong><p>{project.intro}</p><div className="caseCore"><span>业务场景 · 关键动作 · 结果</span><p>{project.core}</p></div></div>
  </a>
}

function BrandComparison({brand,index,onPreview}){
  return <article className="brandComparison" data-reveal>
    <header className="brandComparisonHead"><span>BRAND {String(index+1).padStart(2,'0')}</span><div><h3>{brand.name}</h3><p>{brand.period} 同期经营数据</p></div></header>
    <div className="brandYearGrid">{brand.years.map((year,yearIndex)=><section className="brandYear" key={year.year}>
      <button type="button" className="brandYearMedia" onClick={()=>onPreview({src:year.image,title:brand.name+' '+year.year,index:yearIndex})} aria-label={'查看 '+brand.name+' '+year.year+' 数据截图'}><img src={year.image} alt={brand.name+' '+year.year+' 年 1—6 月经营数据'} loading="lazy"/></button>
      <header><span>{year.year}</span><small>JAN — JUN</small></header>
      <dl>{year.metrics.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section>)}</div>
    <div className="brandComparisonSummary">
      <div className="brandChangeRow">{brand.changes.map(change=><span key={change}>{change}</span>)}</div>
      <p>{brand.summary}</p>
      <ol>{brand.operations.map((operation,operationIndex)=><li key={operation}><span>{String(operationIndex+1).padStart(2,'0')}</span><p>{operation}</p></li>)}</ol>
    </div>
  </article>
}

function ProjectPage({project}){
  const [detailPreview,setDetailPreview]=useState(null)
  const category=projectCategories.find(c=>c.key===project.category)
  useEffect(()=>{
    window.scrollTo({top:0,behavior:'auto'})
    const oldTitle=document.title
    document.title=`${project.title} — YAO PORTFOLIO`
    return()=>{document.title=oldTitle}
  },[project])
  useEffect(()=>{
    if(!detailPreview)return
    const previousOverflow=document.body.style.overflow
    const closeOnEscape=event=>{if(event.key==='Escape')setDetailPreview(null)}
    document.body.style.overflow='hidden'
    document.addEventListener('keydown',closeOnEscape)
    return()=>{document.body.style.overflow=previousOverflow;document.removeEventListener('keydown',closeOnEscape)}
  },[detailPreview])
  const comparisons=project.brandComparisons||[]
  const detailPages=project.detailPages||[]
  const posterImages=project.posterImages||[]
  const excludedImages=new Set([...posterImages,...(project.hiddenImages||[])])
  const videos=project.videos.map((src,index)=>({src,poster:posterImages[index],note:project.videoNotes?.[index]||project.title+' 最终视频成果'}))
  const images=project.images.map((src,index)=>({src,note:project.imageNotes?.[index]||project.title+' 补充图片资料'})).filter(item=>!excludedImages.has(item.src))
  const imageSectionNo=String(1+(comparisons.length?1:0)+(detailPages.length?1:0)+(videos.length?1:0)).padStart(2,'0')
  const hasMedia=comparisons.length||detailPages.length||images.length||videos.length
  return <main className="projectPage">
    <div className="globalGrain" aria-hidden="true"/>
    <nav className="projectNav shell"><a href="#experience"><ArrowLeft size={15}/> 返回项目</a><span>{category.en} / {project.no}</span><a href="mailto:63159509@qq.com">CONTACT <ArrowUpRight size={15}/></a></nav>
    <article className="projectDetail shell">
      <header className="projectHero"><p>{category.title} / {project.type}</p><h1>{project.title}</h1><blockquote>{project.core}</blockquote><div><span>PROJECT RESULT</span><strong>{project.result}</strong></div></header>
      <section className="projectSummary"><div><small>PROJECT BRIEF</small><h2>项目说明</h2></div><div><p>{project.detail}</p><dl><div><dt>核心能力</dt><dd>{project.ability}</dd></div>{project.metricValue&&<div className="projectMetricRow"><dt>核心数据</dt><dd><strong>{project.metricValue}</strong><span>{project.metricLabel}</span></dd></div>}</dl></div></section>
      {project.socialPost&&<section className="socialPost" data-reveal><figure className="socialPostCover"><img src={project.cover} alt={`${project.socialPost.title} 封面`} /></figure><div className="socialPostContent"><header><span>CONTENT SAMPLE / XIAOHONGSHU</span><h2>{project.socialPost.title}</h2></header><div className="socialPostBody">{project.socialPost.body.split(/\n\n/).map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div></div></section>}
      {!project.socialPost&&<section className="projectMedia">
        {hasMedia?<div className="projectArchive">
          {comparisons.length>0&&<section className="mediaCollection brandComparisonCollection"><header className="mediaCollectionHead"><span>01 / PERFORMANCE</span><div><h3>三品牌同期经营对比</h3><p>每个品牌左侧为 2020 年、右侧为 2021 年，下方结合经营结果总结增长方法。</p></div></header><div className="brandComparisonList">{comparisons.map((brand,index)=><BrandComparison brand={brand} index={index} onPreview={setDetailPreview} key={brand.name}/>)}</div></section>}
          {detailPages.length>0&&<section className="mediaCollection detailPagesCollection"><header className="mediaCollectionHead"><span>01 / DETAIL</span><div><h3>电商详情页</h3><p>横向浏览项目预览，点击任意页面查看完整长图。</p></div></header><div className="detailPageRail" aria-label="电商详情页横向展廊"><div className="detailPageRailLead"><small>SCROLL TO EXPLORE</small><strong>09</strong><span>LONG-FORM<br/>PAGES</span></div>{detailPages.map((item,index)=><button type="button" className="detailPageCard" key={item.src} onClick={()=>setDetailPreview({...item,index})} aria-label={`查看完整页面：${item.title}`}><img src={item.thumb} alt={item.title} loading="lazy"/><span><b>PAGE {String(index+1).padStart(2,'0')}</b><strong>{item.title}</strong><em>OPEN FULL PAGE ↗</em></span></button>)}</div></section>}
          {videos.length>0&&<section className="mediaCollection"><header className="mediaCollectionHead"><span>{detailPages.length?'02':'01'} / VIDEO</span><div><h3>视频成果</h3><p>展示最终成片、动态节奏与实际交付效果。</p></div></header><div className={`projectVideoGrid ${videos.length===1?'is-single':''}`}>{videos.map((item,index)=><figure className="mediaFigure videoFigure" key={item.src}><video src={item.src} poster={item.poster||undefined} controls preload="metadata"/><figcaption><span>VIDEO {String(index+1).padStart(2,'0')}</span><strong>{item.note}</strong></figcaption></figure>)}</div></section>}
          {images.length>0&&<section className="mediaCollection"><header className="mediaCollectionHead"><span>{imageSectionNo} / IMAGE</span><div><h3>图片资料</h3><p>补充展示工作流结构、关键视觉与项目结果，不重复视频画面。</p></div></header><div className="projectImageGrid">{images.map((item,index)=><figure className="mediaFigure imageFigure" key={item.src}><img src={item.src} alt={`${project.title} 图片资料 ${index+1}`} loading="lazy"/><figcaption><span>IMAGE {String(index+1).padStart(2,'0')}</span><strong>{item.note}</strong></figcaption></figure>)}</div></section>}
        </div>:<div className="projectNoMedia"><span>{category.en}</span><strong>{project.core}</strong><p>该项目的公开图片或视频资料待补充，当前仅展示经简历确认的职责与结果。</p></div>}
      </section>}
      {project.externalUrl&&<section className="projectExternalLink" data-reveal><div><span>PROJECT DATA</span><strong>成果记录保存在飞书多维表格</strong></div><a href={project.externalUrl} target="_blank" rel="noreferrer">{project.externalLabel||'打开外部成果表格'} <ExternalLink size={16}/></a></section>}
      {detailPreview&&<div className="detailLightbox" role="dialog" aria-modal="true" aria-label={detailPreview.title} onClick={()=>setDetailPreview(null)}><div className="detailLightboxPanel" onClick={event=>event.stopPropagation()}><header><div><span>PAGE {String(detailPreview.index+1).padStart(2,'0')}</span><strong>{detailPreview.title}</strong></div><button type="button" onClick={()=>setDetailPreview(null)} aria-label="关闭完整页面">CLOSE ×</button></header><div className="detailLightboxScroll"><img src={detailPreview.src} alt={detailPreview.title}/></div></div></div>}
      <footer className="projectFooter"><a href="#experience"><ArrowLeft size={16}/> 返回全部项目</a><a href="mailto:63159509@qq.com">讨论类似项目 <ArrowUpRight size={16}/></a></footer>
    </article>
  </main>
}

function Section({id,no,en,title,purpose,children}){return <section className="section" id={id}><div className="shell"><header className="sectionHead" data-reveal><div className="sectionIndex"><div><b><span>{no}</span></b><small><span>{en}</span></small></div></div><div className="sectionHeadingText"><h2>{title}</h2><p>{purpose}</p></div></header>{children}</div></section>}
function Stat({n,u,t}){return <div><strong>{n}<sup>{u}</sup></strong><span>{t}</span></div>}
createRoot(document.getElementById('root')).render(<App/>)
