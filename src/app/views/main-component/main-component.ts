import { Component, HostListener } from '@angular/core';
import { SPARKING_ROSTER, SparkingCharacter } from '../../shared/data/sparking-roster.data';

export interface ExpandedMediaPreview {
  src: string;
  title: string;
  titlePosition: 'top' | 'bottom';
  isGif: boolean;
}

export interface BattleUltimateCard {
  slotIndex: number;
  charName: string;
  charImage: string;
  moveName: string;
  gif: string;
}

export interface HelpSlide {
  badge: string;
  title: string;
  description: string;
  tip: string;
}

@Component({
  selector: 'app-main-component',
  standalone: false,
  templateUrl: './main-component.html',
  styleUrl: './main-component.css'
})
export class MainComponent {
  // Roster completo registrado
  allCharacters: SparkingCharacter[] = SPARKING_ROSTER;

  // 5 slots superiores (null = casilla vacía)
  teamSlots: (SparkingCharacter | null)[] = [null, null, null, null, null];

  // Toggle para activar o desactivar el límite de 15 DP (DP Battle vs Modo Libre)
  isDpBattleMode: boolean = true;

  // Índice del slot que tiene abierto el menú desplegable (null = cerrado)
  openSlotMenuIndex: number | null = null;

  // Índice del slot origen cuando el usuario elige "Mover"
  movingFromSlotIndex: number | null = null;

  // Toggle para mostrar u ocultar transformaciones en la cuadrícula principal
  showTransformationsInGrid: boolean = false;

  // Ficha abierta actualmente (Modal)
  selectedCharacter: SparkingCharacter | null = null;

  // Visor ampliado para imagen o GIF de la ficha
  expandedMedia: ExpandedMediaPreview | null = null;

  // Personaje esperando a sustituir a uno de los 5 slots cuando el equipo está lleno
  pendingReplacementChar: SparkingCharacter | null = null;

  // Índice actual del GIF en el Showcase de la ficha
  currentMoveIndex: number = 0;

  // Ventana de Iniciar Batalla con los cuadros de Ultis
  isBattleModalOpen: boolean = false;
  battleUltimateCards: BattleUltimateCard[] = [];

  // Modal de Ayuda (?) con carrusel de flechas
  isHelpModalOpen: boolean = false;
  currentHelpSlideIndex: number = 0;

  helpSlides: HelpSlide[] = [
    {
      badge: '1 / 5 • Equipo',
      title: '5 Casillas y Coste DP',
      description:
        'Selecciona hasta 5 luchadores para tu equipo. Cada personaje suma su coste de DP y el contador muestra si cumples con el límite de 15 DP.',
      tip: 'Si el equipo tiene 5 personajes y añades otro, se activará el modo sustitución para elegir a quién reemplazar.'
    },
    {
      badge: '2 / 5 • Modos',
      title: 'Toggle DP Battle / Modo Libre',
      description:
        'Junto al contador de DP puedes alternar entre DP Battle (máximo 15 DP) y Modo Libre (sin límite de DP para probar combinaciones locas).',
      tip: 'En Modo Libre cualquier equipo con al menos 1 personaje es válido para iniciar batalla.'
    },
    {
      badge: '3 / 5 • Gestión',
      title: 'Menú al Clicar un Miembro',
      description:
        'Al hacer clic en un personaje ya colocado en el equipo se abre un desplegable con tres opciones: Datos (abre su ficha), Mover (intercambia su casilla con otra) y Quitar del equipo.',
      tip: 'Pulsa "Mover" y luego haz clic en otra casilla de los 5 huecos para cambiar su orden.'
    },
    {
      badge: '4 / 5 • Roster',
      title: 'Transformaciones, Fusiones y Bloqueos',
      description:
        'Usa el interruptor de la barra superior para mostrar u ocultar formas no base en la cuadrícula. Pasa el ratón por una carta para ver sus miniaturas de transformaciones y fusiones.',
      tip: 'Los personajes y variantes de la misma familia quedan bloqueados si ya forman parte del equipo (salvo los repetibles).'
    },
    {
      badge: '5 / 5 • Showcase y Batalla',
      title: 'Ficha, Visor Ampliado y Break the Limits',
      description:
        'En la ficha puedes navegar por los GIFs del moveset con las flechas, ampliar el retrato o el GIF a pantalla grande y, con un equipo válido, pulsar "Iniciar Batalla" para ver las Ultis en orden.',
      tip: 'En el visor ampliado también tienes las flechas para cambiar de técnica sin cerrarlo.'
    }
  ];

  // Personajes visibles en la cuadrícula según el toggle
  get visibleRoster(): SparkingCharacter[] {
    if (this.showTransformationsInGrid) {
      return this.allCharacters;
    }
    return this.allCharacters.filter(char => char.isBaseForm);
  }

  // Lista de personajes navegable desde las flechas laterales de la ficha
  get modalNavigationRoster(): SparkingCharacter[] {
    const baseList = this.visibleRoster;
    if (!this.selectedCharacter) {
      return baseList;
    }

    const existsInBase = baseList.some(c => c.id === this.selectedCharacter!.id);
    if (existsInBase) {
      return baseList;
    }

    // Si se abrió una transformación con el toggle desactivado, mantiene el orden del roster completo
    return this.allCharacters;
  }

  // Miembros activos del equipo (sin huecos vacíos)
  get activeTeamMembers(): SparkingCharacter[] {
    return this.teamSlots.filter((slot): slot is SparkingCharacter => slot !== null);
  }

  // Cálculo automático del DP Cost total
  get totalDpCost(): number {
    return this.teamSlots.reduce((acc, char) => acc + (char ? char.dpCost : 0), 0);
  }

  // Comprobar si el equipo está completamente vacío
  get isTeamEmpty(): boolean {
    return this.teamSlots.every(slot => slot === null);
  }

  // Comprobar si el equipo es válido para iniciar batalla
  get isTeamValid(): boolean {
    if (this.isTeamEmpty) return false;
    if (!this.isDpBattleMode) return true;
    return this.totalDpCost <= 15;
  }

  // Cerrar el desplegable del slot si se hace clic fuera
  @HostListener('document:click')
  onDocumentClick(): void {
    this.openSlotMenuIndex = null;
  }

  // Abrir y cerrar carrusel de ayuda (?)
  openHelpModal(event?: Event): void {
    if (event) event.stopPropagation();
    this.openSlotMenuIndex = null;
    this.currentHelpSlideIndex = 0;
    this.isHelpModalOpen = true;
  }

  closeHelpModal(): void {
    this.isHelpModalOpen = false;
  }

  prevHelpSlide(): void {
    const total = this.helpSlides.length;
    if (total <= 1) return;
    this.currentHelpSlideIndex = (this.currentHelpSlideIndex - 1 + total) % total;
  }

  nextHelpSlide(): void {
    const total = this.helpSlides.length;
    if (total <= 1) return;
    this.currentHelpSlideIndex = (this.currentHelpSlideIndex + 1) % total;
  }

  selectHelpSlide(index: number): void {
    this.currentHelpSlideIndex = index;
  }

  // Comprobar si un personaje (o alguna de sus transformaciones) ya está en el equipo
  isCharacterDisabled(char: SparkingCharacter): boolean {
    if (char.repeatable) {
      return false;
    }

    const familyIds = new Set([char.id, ...char.transformations]);

    return this.teamSlots.some(
      slot => slot !== null && familyIds.has(slot.id)
    );
  }

  // Obtener los objetos reales de las transformaciones de un personaje
  getTransformations(char: SparkingCharacter): SparkingCharacter[] {
    return char.transformations
      .map(id => this.allCharacters.find(c => c.id === id))
      .filter((c): c is SparkingCharacter => !!c);
  }

  // Obtener los objetos reales de las fusiones de un personaje
  getFusions(char: SparkingCharacter): SparkingCharacter[] {
    return char.fusions
      .map(id => this.allCharacters.find(c => c.id === id))
      .filter((c): c is SparkingCharacter => !!c);
  }

  // Abrir ficha de un personaje
  openCharacterModal(char: SparkingCharacter, event?: Event): void {
    if (event) event.stopPropagation();
    this.openSlotMenuIndex = null;
    this.expandedMedia = null;
    this.selectedCharacter = char;
    this.currentMoveIndex = 0;
  }

  closeModal(): void {
    this.expandedMedia = null;
    this.selectedCharacter = null;
  }

  // Navegar al personaje anterior en la ficha respetando el toggle de transformaciones
  prevCharacterInModal(event?: Event): void {
    if (event) event.stopPropagation();
    if (!this.selectedCharacter) return;

    const list = this.modalNavigationRoster;
    if (list.length <= 1) return;

    const currentIndex = list.findIndex(c => c.id === this.selectedCharacter!.id);
    const prevIndex = currentIndex === -1
      ? 0
      : (currentIndex - 1 + list.length) % list.length;

    this.expandedMedia = null;
    this.selectedCharacter = list[prevIndex];
    this.currentMoveIndex = 0;
  }

  // Navegar al personaje siguiente en la ficha respetando el toggle de transformaciones
  nextCharacterInModal(event?: Event): void {
    if (event) event.stopPropagation();
    if (!this.selectedCharacter) return;

    const list = this.modalNavigationRoster;
    if (list.length <= 1) return;

    const currentIndex = list.findIndex(c => c.id === this.selectedCharacter!.id);
    const nextIndex = currentIndex === -1
      ? 0
      : (currentIndex + 1) % list.length;

    this.expandedMedia = null;
    this.selectedCharacter = list[nextIndex];
    this.currentMoveIndex = 0;
  }

  // Abrir imagen del personaje en grande (nombre debajo)
  openExpandedImage(char: SparkingCharacter, event?: Event): void {
    if (event) event.stopPropagation();
    this.expandedMedia = {
      src: char.image,
      title: char.name,
      titlePosition: 'bottom',
      isGif: false
    };
  }

  // Abrir GIF del moveset en grande (nombre del ataque encima)
  openExpandedGif(event?: Event): void {
    if (event) event.stopPropagation();
    const moves = this.selectedCharacter?.moveset;
    if (!moves || !moves[this.currentMoveIndex]) return;

    const currentMove = moves[this.currentMoveIndex];
    this.expandedMedia = {
      src: currentMove.gif,
      title: currentMove.name || 'Movimiento',
      titlePosition: 'top',
      isGif: true
    };
  }

  closeExpandedMedia(event?: Event): void {
    if (event) event.stopPropagation();
    this.expandedMedia = null;
  }

  prevMove(): void {
    const total = this.selectedCharacter?.moveset?.length || 0;
    if (total <= 1) return;
    this.currentMoveIndex = (this.currentMoveIndex - 1 + total) % total;
    this.syncExpandedGif();
  }

  nextMove(): void {
    const total = this.selectedCharacter?.moveset?.length || 0;
    if (total <= 1) return;
    this.currentMoveIndex = (this.currentMoveIndex + 1) % total;
    this.syncExpandedGif();
  }

  selectMove(index: number): void {
    this.currentMoveIndex = index;
    this.syncExpandedGif();
  }

  private syncExpandedGif(): void {
    if (!this.expandedMedia?.isGif || !this.selectedCharacter?.moveset) return;
    const currentMove = this.selectedCharacter.moveset[this.currentMoveIndex];
    if (currentMove) {
      this.expandedMedia = {
        src: currentMove.gif,
        title: currentMove.name || 'Movimiento',
        titlePosition: 'top',
        isGif: true
      };
    }
  }

  // Añadir personaje al equipo
  addToTeam(char: SparkingCharacter): void {
    if (this.isCharacterDisabled(char)) {
      return;
    }

    this.openSlotMenuIndex = null;
    this.movingFromSlotIndex = null;

    const emptyIndex = this.teamSlots.findIndex(slot => slot === null);

    if (emptyIndex !== -1) {
      this.teamSlots[emptyIndex] = char;
      this.closeModal();
    } else {
      this.pendingReplacementChar = char;
      this.closeModal();
    }
  }

  // Hacer clic en una casilla superior
  onSlotClick(index: number, event: Event): void {
    event.stopPropagation();

    if (this.movingFromSlotIndex !== null) {
      if (this.movingFromSlotIndex !== index) {
        const temp = this.teamSlots[this.movingFromSlotIndex];
        this.teamSlots[this.movingFromSlotIndex] = this.teamSlots[index];
        this.teamSlots[index] = temp;
      }
      this.movingFromSlotIndex = null;
      this.openSlotMenuIndex = null;
      return;
    }

    if (this.pendingReplacementChar) {
      this.teamSlots[index] = this.pendingReplacementChar;
      this.pendingReplacementChar = null;
      this.openSlotMenuIndex = null;
      return;
    }

    if (this.teamSlots[index] !== null) {
      this.openSlotMenuIndex = this.openSlotMenuIndex === index ? null : index;
    } else {
      this.openSlotMenuIndex = null;
    }
  }

  viewSlotCharacterData(char: SparkingCharacter, event: Event): void {
    event.stopPropagation();
    this.openSlotMenuIndex = null;
    this.openCharacterModal(char);
  }

  startMovingSlot(index: number, event: Event): void {
    event.stopPropagation();
    this.openSlotMenuIndex = null;
    this.movingFromSlotIndex = index;
  }

  cancelMove(): void {
    this.movingFromSlotIndex = null;
  }

  removeSlotCharacter(index: number, event: Event): void {
    event.stopPropagation();
    this.teamSlots[index] = null;
    this.openSlotMenuIndex = null;
    if (this.movingFromSlotIndex === index) {
      this.movingFromSlotIndex = null;
    }
  }

  cancelReplacement(): void {
    this.pendingReplacementChar = null;
  }

  // ================= VENTANA DE INICIAR BATALLA (CUADROS EN ORDEN) =================
  startBattle(): void {
    if (!this.isTeamValid) return;

    this.openSlotMenuIndex = null;
    this.movingFromSlotIndex = null;
    this.pendingReplacementChar = null;

    const cards: BattleUltimateCard[] = [];

    this.teamSlots.forEach((member, index) => {
      if (!member) return;
      const validMoves = (member.moveset || []).filter(m => m.gif && m.gif.trim() !== '');
      if (validMoves.length > 0) {
        const lastMove = validMoves[validMoves.length - 1];
        cards.push({
          slotIndex: index + 1,
          charName: member.name,
          charImage: member.image,
          moveName: lastMove.name || 'Ultimate',
          gif: lastMove.gif
        });
      }
    });

    this.battleUltimateCards = cards;
    this.isBattleModalOpen = true;
  }

  closeBattleModal(): void {
    this.isBattleModalOpen = false;
  }

  // Control por teclado (flechas izquierda/derecha y Escape)
  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    const isLeft = event.key === 'ArrowLeft';
    const isRight = event.key === 'ArrowRight';
    const isEscape = event.key === 'Escape';

    if (!isLeft && !isRight && !isEscape) {
      return;
    }

    // 1. Prioridad máxima: Visor ampliado (imagen o GIF)
    if (this.expandedMedia) {
      if (isEscape) {
        event.preventDefault();
        this.closeExpandedMedia();
        return;
      }

      if (this.expandedMedia.isGif) {
        event.preventDefault();
        if (isLeft) this.prevMove();
        if (isRight) this.nextMove();
      }
      return;
    }

    // 2. Modal de Ayuda (?)
    if (this.isHelpModalOpen) {
      event.preventDefault();
      if (isEscape) {
        this.closeHelpModal();
        return;
      }
      if (isLeft) this.prevHelpSlide();
      if (isRight) this.nextHelpSlide();
      return;
    }

    // 3. Ficha detallada del personaje
    if (this.selectedCharacter) {
      event.preventDefault();
      if (isEscape) {
        this.closeModal();
        return;
      }
      if (isLeft) this.prevCharacterInModal();
      if (isRight) this.nextCharacterInModal();
      return;
    }

    // 4. Ventana de Iniciar Batalla
    if (this.isBattleModalOpen && isEscape) {
      event.preventDefault();
      this.closeBattleModal();
    }
  }
}