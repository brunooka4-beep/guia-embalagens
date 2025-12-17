"use client"

import type React from "react"

import { useState } from "react"
import { Ribbon, Package, Eye, Slice, ChevronRight, CheckCircle2 } from "lucide-react"

type PackagingCategory = "classica" | "rustica" | "transparente" | "individual"

interface InstructionStep {
  text: string
}

interface PackagingIdea {
  id: number
  title: string
  cost: string
  difficulty: string
  difficultyColor: string
  materials: string[]
  instructions: InstructionStep[]
  imageQuery: string
}

const packagingData: Record<PackagingCategory, PackagingIdea[]> = {
  classica: [
    {
      id: 1,
      title: "O Poder do Laço de Cetim",
      cost: "R$ 1,50",
      difficulty: "Fácil",
      difficultyColor: "bg-blue-100 text-blue-700",
      materials: ["Fita cetim 22mm (1m)", "Papel seda", "Adesivo decorativo", "Tesoura"],
      instructions: [
        { text: "**Forre** o interior da caixa com o papel seda, criando um 'ninho' aconchegante para o produto." },
        { text: "**Coloque** o Panettone ou doce centralizado dentro da caixa." },
        { text: "**Corte** aproximadamente 1 metro de fita de cetim." },
        { text: "**Passe** a fita por baixo da caixa e cruze-a no topo." },
        { text: "**Faça** o primeiro nó bem firme e centralizado." },
        { text: "**Crie** duas alças generosas com a fita, formando o laço duplo." },
        { text: "**Ajuste** as pontas do laço para ficarem simétricas e volumosas." },
        { text: "**Finalize** colando o adesivo decorativo no centro do laço." },
      ],
      imageQuery: "elegant gift box with satin ribbon bow champagne color luxury packaging",
    },
    {
      id: 2,
      title: "Fita Dupla com Tag Personalizada",
      cost: "R$ 2,00",
      difficulty: "Médio",
      difficultyColor: "bg-yellow-100 text-yellow-700",
      materials: ["Fita larga 38mm", "Fita fina 10mm", "Tags kraft", "Caneta dourada", "Furadora"],
      instructions: [
        { text: "**Envolva** a caixa com a fita larga (38mm), fixando com fita dupla-face por baixo." },
        { text: "**Sobreponha** a fita fina (10mm) centralizada sobre a fita larga." },
        { text: "**Fure** a tag kraft em um dos cantos usando a furadora." },
        { text: "**Escreva** o nome do cliente na tag com a caneta dourada, em letra cursiva." },
        { text: "**Passe** a ponta da fita fina pelo furo da tag." },
        { text: "**Amarre** um laço simples, deixando a tag pendente." },
        { text: "**Corte** as pontas da fita em diagonal para um acabamento elegante." },
      ],
      imageQuery: "gift box double ribbon tag personalized elegant confectionery packaging",
    },
  ],
  rustica: [
    {
      id: 1,
      title: "Caixa Kraft com Barbante e Alecrim",
      cost: "R$ 1,20",
      difficulty: "Fácil",
      difficultyColor: "bg-blue-100 text-blue-700",
      materials: ["Caixa kraft", "Barbante juta (50cm)", "Alecrim seco", "Adesivo redondo"],
      instructions: [
        { text: "**Monte** a caixa kraft seguindo as dobras pré-marcadas." },
        { text: "**Acomode** o produto dentro da caixa com papel manteiga se necessário." },
        { text: "**Feche** a tampa da caixa com cuidado." },
        { text: "**Envolva** a caixa com o barbante de juta, dando duas voltas cruzadas." },
        { text: "**Dê** um nó firme no topo da caixa." },
        { text: "**Encaixe** o raminho de alecrim seco por baixo do nó do barbante." },
        { text: "**Cole** o adesivo redondo da sua marca sobre o nó, fixando tudo." },
      ],
      imageQuery: "rustic kraft paper box with jute twine rosemary artisan bakery packaging",
    },
    {
      id: 2,
      title: "Saco Kraft com Janela",
      cost: "R$ 0,80",
      difficulty: "Fácil",
      difficultyColor: "bg-blue-100 text-blue-700",
      materials: ["Saco kraft com janela", "Mini pregador de madeira", "Adesivo da marca", "Papel manteiga"],
      instructions: [
        { text: "**Forre** o fundo interno do saco com um pedaço de papel manteiga." },
        { text: "**Coloque** a fatia ou doce dentro do saco, posicionando para aparecer na janela." },
        { text: "**Dobre** a boca do saco duas vezes para baixo, com dobras de 2cm cada." },
        { text: "**Prenda** a dobra com o mini pregador de madeira no centro." },
        { text: "**Cole** o adesivo da sua marca na frente do saco, abaixo da janela." },
        { text: "**Verifique** se o produto está bem visível pela janela de acetato." },
      ],
      imageQuery: "kraft paper bag window wooden clip artisan pastry packaging display",
    },
  ],
  transparente: [
    {
      id: 1,
      title: "Cúpula de Acetato Elegante",
      cost: "R$ 3,00",
      difficulty: "Médio",
      difficultyColor: "bg-yellow-100 text-yellow-700",
      materials: ["Cúpula acetato", "Base de papelão", "Papel seda colorido", "Fita cetim fina"],
      instructions: [
        { text: "**Forre** a base de papelão com o papel seda, criando um fundo bonito." },
        { text: "**Dobre** as sobras do papel seda para baixo da base, fixando com fita." },
        { text: "**Centralize** o produto sobre a base forrada." },
        { text: "**Encaixe** a cúpula de acetato sobre a base, verificando o alinhamento." },
        { text: "**Meça** a fita cetim para dar a volta na base da cúpula." },
        { text: "**Cole** a fita ao redor da junção entre base e cúpula." },
        { text: "**Finalize** com um pequeno laço na frente usando a sobra da fita." },
      ],
      imageQuery: "clear acetate dome cover elegant dessert presentation luxury patisserie",
    },
    {
      id: 2,
      title: "Caixa Acetato com Base Dourada",
      cost: "R$ 4,50",
      difficulty: "Fácil",
      difficultyColor: "bg-blue-100 text-blue-700",
      materials: ["Caixa acetato", "Base dourada", "Fita organza", "Tag de agradecimento"],
      instructions: [
        { text: "**Posicione** a base dourada dentro da caixa de acetato." },
        { text: "**Coloque** o produto centralizado sobre a base dourada." },
        { text: "**Feche** a caixa de acetato com cuidado para não marcar." },
        { text: "**Envolva** a caixa com a fita organza, passando por cima e por baixo." },
        { text: "**Amarre** um laço delicado no topo da caixa." },
        { text: "**Prenda** a tag de agradecimento na alça do laço." },
        { text: "**Ajuste** o laço para ficar volumoso e elegante." },
      ],
      imageQuery: "transparent acetate box golden base premium panettone packaging luxury",
    },
  ],
  individual: [
    {
      id: 1,
      title: "Fatia em Caixa Triangular",
      cost: "R$ 1,00",
      difficulty: "Fácil",
      difficultyColor: "bg-blue-100 text-blue-700",
      materials: ["Caixa triangular com visor", "Adesivo lacre", "Guardanapo de papel", "Base de papelão"],
      instructions: [
        { text: "**Monte** a caixa triangular seguindo as dobras indicadas." },
        { text: "**Coloque** a pequena base de papelão no fundo da caixa." },
        { text: "**Envolva** a fatia com o guardanapo de papel pela base." },
        { text: "**Acomode** a fatia na caixa com a ponta voltada para frente." },
        { text: "**Feche** a tampa, encaixando as abas corretamente." },
        { text: "**Cole** o adesivo lacre na junção da tampa, selando a caixa." },
        { text: "**Verifique** se a fatia está visível pelo visor de acetato." },
      ],
      imageQuery: "triangle slice box window cake portion individual packaging patisserie",
    },
    {
      id: 2,
      title: "Mini Dome Individual",
      cost: "R$ 2,50",
      difficulty: "Médio",
      difficultyColor: "bg-yellow-100 text-yellow-700",
      materials: ["Mini dome", "Pratinho dourado", "Fita fina (30cm)", "Etiqueta de ingredientes"],
      instructions: [
        { text: "**Posicione** a fatia centralizada no pratinho dourado." },
        { text: "**Cubra** com a mini dome, verificando se encaixa bem na base." },
        { text: "**Envolva** a base com a fita fina, dando uma volta completa." },
        { text: "**Amarre** um laço pequeno e delicado." },
        { text: "**Corte** as pontas da fita em V para um acabamento profissional." },
        { text: "**Cole** a etiqueta de ingredientes na parte de trás do pratinho." },
      ],
      imageQuery: "mini dome individual dessert slice golden plate elegant presentation",
    },
  ],
}

const tabs: { id: PackagingCategory; label: string; icon: React.ReactNode }[] = [
  { id: "classica", label: "Clássica (Fitas)", icon: <Ribbon className="w-4 h-4" /> },
  { id: "rustica", label: "Rústica (Kraft)", icon: <Package className="w-4 h-4" /> },
  { id: "transparente", label: "Transparente (Acetato)", icon: <Eye className="w-4 h-4" /> },
  { id: "individual", label: "Individual (Fatias)", icon: <Slice className="w-4 h-4" /> },
]

function renderInstructionText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={index} className="font-semibold text-[#A85D48]">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return part
  })
}

export function PackagingGuide() {
  const [activeTab, setActiveTab] = useState<PackagingCategory>("classica")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [checkedMaterials, setCheckedMaterials] = useState<Set<string>>(new Set())

  const currentIdeas = packagingData[activeTab]
  const currentIdea = currentIdeas[currentIndex]

  const handleTabChange = (tab: PackagingCategory) => {
    if (tab === activeTab) return
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveTab(tab)
      setCurrentIndex(0)
      setCheckedMaterials(new Set())
      setIsTransitioning(false)
    }, 150)
  }

  const handleNextIdea = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % currentIdeas.length)
      setCheckedMaterials(new Set())
      setIsTransitioning(false)
    }, 150)
  }

  const toggleMaterial = (material: string) => {
    setCheckedMaterials((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(material)) {
        newSet.delete(material)
      } else {
        newSet.add(material)
      }
      return newSet
    })
  }

  return (
    <div className="min-h-screen bg-[#F5F0E6] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#3C4650] mb-2 text-balance">
            Guia Visual: Embalagens que Vendem
          </h1>
          <p className="text-[#3C4650]/70 text-lg">Ideias de luxo com custo baixo para valorizar seu produto.</p>
        </header>

        {/* Navigation Tabs */}
        <nav className="mb-6 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2 min-w-max pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-[#A85D48] text-white shadow-md"
                    : "bg-white text-[#3C4650] hover:bg-[#A85D48]/10 border border-[#3C4650]/10"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Card Header with Title */}
        <div
          className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-opacity duration-150 ${
            isTransitioning ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="p-6 pb-4">
            <div className="flex items-start justify-between gap-4 mb-4">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#3C4650] text-balance">
                {currentIdea.title}
              </h2>
              {/* Idea Counter */}
              <span className="flex-shrink-0 text-sm font-medium text-[#3C4650]/50 bg-[#F5F0E6] px-3 py-1 rounded-full">
                {currentIndex + 1} / {currentIdeas.length}
              </span>
            </div>
            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-700">
                Custo: {currentIdea.cost}
              </span>
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${currentIdea.difficultyColor}`}
              >
                {currentIdea.difficulty}
              </span>
            </div>
          </div>

          <div className="mx-4 mb-4 p-4 bg-[#F9F6F0] rounded-xl border border-[#A85D48]/20">
            <h3 className="text-sm font-semibold text-[#3C4650] uppercase tracking-wide mb-3">Lista de Materiais</h3>
            <ul className="space-y-2">
              {currentIdea.materials.map((material, index) => (
                <li key={index}>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={checkedMaterials.has(material)}
                      onChange={() => toggleMaterial(material)}
                      className="sr-only"
                    />
                    <CheckCircle2
                      className={`flex-shrink-0 w-5 h-5 transition-colors ${
                        checkedMaterials.has(material)
                          ? "text-[#A85D48]"
                          : "text-[#3C4650]/30 group-hover:text-[#A85D48]/60"
                      }`}
                    />
                    <span
                      className={`text-sm transition-all ${
                        checkedMaterials.has(material) ? "text-[#3C4650]/50 line-through" : "text-[#3C4650]"
                      }`}
                    >
                      {material}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div className="px-6 py-4">
            <h3 className="text-sm font-semibold text-[#3C4650] uppercase tracking-wide mb-5">Instruções</h3>
            <ol className="space-y-5">
              {currentIdea.instructions.map((instruction, index) => (
                <li key={index} className="flex gap-4">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#3C4650] text-white text-sm font-semibold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <p className="text-[#3C4650] leading-relaxed pt-0.5">{renderInstructionText(instruction.text)}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Next Button */}
          {currentIdeas.length > 1 && (
            <div className="p-4 border-t border-[#3C4650]/10 mt-2">
              <button
                onClick={handleNextIdea}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#A85D48] text-white rounded-xl font-medium hover:bg-[#8B4D3B] transition-colors duration-200"
              >
                Próxima Ideia
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Footer Tip */}
        <p className="text-center text-sm text-[#3C4650]/60 mt-6">
          Dica: Separe todos os materiais antes de começar para agilizar o processo!
        </p>
      </div>
    </div>
  )
}
