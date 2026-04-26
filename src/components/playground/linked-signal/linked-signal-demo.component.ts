import { Component, signal, linkedSignal } from '@angular/core';

interface Color {
  name: string;
  hex: string;
}

const ALL_COLORS: Color[] = [
  { name: 'Crimson', hex: '#DC143C' },
  { name: 'Coral', hex: '#FF6B6B' },
  { name: 'Goldenrod', hex: '#DAA520' },
  { name: 'Lime', hex: '#32CD32' },
  { name: 'Teal', hex: '#008080' },
  { name: 'Cobalt', hex: '#0047AB' },
  { name: 'Violet', hex: '#8B00FF' },
];

@Component({
  selector: 'app-linked-signal-demo',
  templateUrl: './linked-signal-demo.component.html',
  styleUrl: './linked-signal-demo.component.scss',
})
export class LinkedSignalDemoComponent {
  allColors = ALL_COLORS;
  filter = signal('');

  filteredColors = signal(this.allColors);

  // linkedSignal: resets to filteredColors()[0] whenever filteredColors changes
  selected = linkedSignal(() => this.filteredColors()[0] ?? null);

  applyFilter(term: string) {
    this.filter.set(term);
    this.filteredColors.set(
      term
        ? this.allColors.filter((c) =>
            c.name.toLowerCase().includes(term.toLowerCase())
          )
        : this.allColors
    );
    // selected automatically resets to the first item in the new list
  }

  selectColor(color: Color) {
    this.selected.set(color); // manual override still works
  }
}
