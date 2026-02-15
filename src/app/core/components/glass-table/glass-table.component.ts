import { Component, input } from '@angular/core';


export interface TableColumn {
    key: string;
    label: string;
    width?: string;
    align?: 'left' | 'center' | 'right';
}

@Component({
    selector: 'app-glass-table',
    standalone: true,
    imports: [],
    template: `
    <div class="glass-container glass-container--card glass-container--table">
      <div class="glass-filter"></div>
      <div class="glass-overlay"></div>
      <div class="glass-specular"></div>
      <div class="glass-content table-content">
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                @for (col of columns(); track col) {
                  <th
                    [style.width]="col.width || 'auto'"
                    [style.text-align]="col.align || 'left'">
                    {{ col.label }}
                  </th>
                }
              </tr>
            </thead>
            <tbody>
              @for (row of data(); track row; let i = $index) {
                <tr [class.striped]="striped() && i % 2 === 1">
                  @for (col of columns(); track col) {
                    <td [style.text-align]="col.align || 'left'">
                      {{ row[col.key] }}
                    </td>
                  }
                </tr>
              }
              @if (!data() || data().length === 0) {
                <tr>
                  <td [attr.colspan]="columns().length" class="empty-state">
                    {{ emptyText() }}
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    
      <svg style="display:none">
        <filter id="lg-dist-table" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.008" numOctaves="2" seed="88" result="noise"/>
          <feGaussianBlur in="noise" stdDeviation="2" result="blurred"/>
          <feDisplacementMap in="SourceGraphic" in2="blurred" scale="50" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </svg>
    </div>
    `,
    styles: [`
    :host { display: block; }
    .glass-container--table {
      border-radius: 1.25rem;
      cursor: default;
    }
    .glass-container--table:hover { transform: none; }
    .table-content { padding: 0; width: 100%; }
    .table-wrapper { width: 100%; overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; }
    thead tr {
      border-bottom: 1px solid rgba(255,255,255,0.12);
    }
    th {
      padding: 0.85rem 1rem;
      color: rgba(255,255,255,0.5);
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      white-space: nowrap;
    }
    td {
      padding: 0.75rem 1rem;
      color: rgba(255,255,255,0.85);
      font-size: 0.9rem;
      font-weight: 500;
      border-bottom: 1px solid rgba(255,255,255,0.06);
    }
    tbody tr {
      transition: background 0.15s ease;
    }
    tbody tr:hover {
      background: rgba(255,255,255,0.05);
    }
    tbody tr:last-child td { border-bottom: none; }
    .striped { background: rgba(255,255,255,0.03); }
    .empty-state {
      text-align: center;
      color: rgba(255,255,255,0.35);
      padding: 2rem 1rem;
      font-style: italic;
    }
  `]
})
export class GlassTableComponent {
    columns = input<TableColumn[]>([]);
    data = input<Record<string, any>[]>([]);
    striped = input<boolean>(true);
    emptyText = input<string>('No data available');
}
