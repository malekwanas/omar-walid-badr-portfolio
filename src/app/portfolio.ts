import { AfterViewInit, Component, ElementRef, HostListener, computed, signal, viewChild } from '@angular/core';
import { PROJECTS, EXPERIENCE, EDUCATION, AWARDS, CV, BOOK, EMAIL, SOCIAL, Filter, Project } from './work';

@Component({ selector: 'owb-portfolio', templateUrl: './portfolio.html' })
export class Portfolio implements AfterViewInit {
  readonly nav = ['Projects', 'About', 'Experience', 'Awards', 'Contact'];
  readonly featured = ['sciara-vista','institute-for-creative-industries','laveria-lamarmora','hiking-through-history']
    .map(id => PROJECTS.find(project => project.id === id)!);
  readonly index = signal(0);
  readonly hero = computed(() => this.featured[this.index()]);
  readonly filters: Filter[] = ['All', 'Architecture', 'Landscape', 'Urban design', 'Competitions'];
  readonly filter = signal<Filter>('All');
  readonly layout = signal<'map' | 'grid' | 'list'>('map');
  readonly selectedId = signal('sciara-vista');
  readonly mapProject = computed(() => this.visible().find(project => project.id === this.selectedId())
    ?? this.visible()[0]);
  readonly mapRelated = computed(() => this.relatedProjects(this.mapProject(), this.visible()));
  readonly galleryRelated = computed(() => {
    const project = this.project();
    return project ? this.relatedProjects(project, PROJECTS) : [];
  });

  private relatedProjects(project: Project, candidates: Project[]) {
    return candidates.filter(other => other.id !== project.id)
      .sort((a, b) => Number(b.category === project.category) - Number(a.category === project.category))
      .slice(0, 2);
  }
  readonly visible = computed(() => PROJECTS.filter(project => this.filter() === 'All'
    || this.filter() === project.category || (this.filter() === 'Competitions' && project.competition)));
  readonly jobs = EXPERIENCE;
  readonly education = EDUCATION;
  readonly awards = AWARDS;
  readonly social = SOCIAL;
  readonly cv = CV;
  readonly book = BOOK;
  readonly email = EMAIL;
  readonly menu = signal(false);
  readonly solid = signal(false);
  readonly copied = signal(false);
  readonly draft = signal(false);
  readonly project = signal<Project | undefined>(undefined);
  readonly frame = signal(0);
  readonly expanded = signal(false);
  private readonly modal = viewChild.required<ElementRef<HTMLDialogElement>>('modal');
  private readonly title = document.title;
  private returnHash?: string;
  private touchStart?: Touch;

  ngAfterViewInit() {
    requestAnimationFrame(() => {
      this.syncProject();
      const id = location.hash.slice(1);
      if (id && !this.project()) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
      this.updateHeader();
    });
  }

  @HostListener('window:hashchange', ['$event'])
  syncProject(event?: HashChangeEvent) {
    const project = PROJECTS.find(item => location.hash.split('?')[0] === '#project/' + item.id);
    const dialog = this.modal().nativeElement;
    if (!project) {
      if (dialog.open) dialog.close();
      this.project.set(undefined);
      document.title = this.title;
      return;
    }
    if (!dialog.open) {
      const previous = event ? new URL(event.oldURL).hash : undefined;
      this.returnHash = previous?.startsWith('#project/') ? undefined : previous;
      dialog.showModal();
    }
    this.project.set(project);
    const image = Number(new URLSearchParams(location.hash.split("?")[1]).get("image"));
    this.frame.set(Number.isInteger(image) && image >= 0 && image < project.frames.length ? image : 0);
    this.expanded.set(false);
    dialog.scrollTo(0, 0);
    dialog.querySelector<HTMLElement>('.close')?.focus({ preventScroll: true });
    document.title = project.title + ' — Omar Walid Badr';
  }

  closeProject() {
    if (this.expanded()) {
      this.expanded.set(false);
      return;
    }
    const hash = this.returnHash ?? '#projects';
    history.replaceState(history.state, '', location.pathname + location.search + hash);
    this.syncProject();
    if (this.returnHash === undefined) document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
  }

  nextProject() {
    const item = PROJECTS[(PROJECTS.indexOf(this.project()!) + 1) % PROJECTS.length];
    history.replaceState(history.state, '', '#project/' + item.id);
    this.syncProject();
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  updateHeader() {
    this.solid.set(window.scrollY > 40);
    if (innerWidth > 820) this.menu.set(false);
  }

  move(delta: number) {
    const count = this.featured.length;
    this.index.update(index => (index + delta + count) % count);
  }

  moveFrame(delta: number) {
    const count = this.project()?.frames.length;
    if (count) this.frame.update(index => (index + delta + count) % count);
  }

  startSwipe(event: TouchEvent) {
    this.touchStart = event.touches.length === 1 ? event.touches[0] : undefined;
  }

  endSwipe(event: TouchEvent, gallery = false) {
    if (!this.touchStart) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - this.touchStart.clientX;
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(point.clientY - this.touchStart.clientY) * 1.6) {
      if (gallery) this.moveFrame(dx < 0 ? 1 : -1);
      else this.move(dx < 0 ? 1 : -1);
    }
    this.touchStart = undefined;
  }

  @HostListener('document:keydown', ['$event'])
  key(event: KeyboardEvent) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'Escape' && this.menu()) {
      this.menu.set(false);
      return;
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    if (this.project()) {
      event.preventDefault();
      this.moveFrame(direction);
    } else if (!this.menu() && scrollY < innerHeight * .4) {
      event.preventDefault();
      this.move(direction);
    }
  }

  async copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      this.copied.set(true);
      window.setTimeout(() => this.copied.set(false), 2100);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById('email')!);
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(range);
    }
  }

  compose(event: SubmitEvent, form: HTMLFormElement) {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(String(data.get('subject')).trim());
    const body = encodeURIComponent(String(data.get('message')).trim() + '\n\n' + String(data.get('name')).trim());
    location.href = 'mailto:' + EMAIL + '?subject=' + subject + '&body=' + body;
  }
}
