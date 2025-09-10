import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
} from '@angular/core';
import { CardStore } from '../../data-access/card.store';

@Component({
  selector: 'app-list-item',
  template: `
    <div class="border-grey-300 flex justify-between border px-2 py-1">
      {{ name() }}
      <button (click)="delete(id())">
        <img class="h-5" src="assets/svg/trash.svg" />
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListItemComponent {
  private cardStore = inject(CardStore);

  readonly id = input.required<number>();
  readonly name = input.required<string>();

  delete(id: number) {
    this.cardStore.deleteOne(id);
  }
}
