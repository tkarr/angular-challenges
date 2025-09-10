import { Component, inject, input } from '@angular/core';
import { CardStore } from '../../data-access/card.store';
import { CardType } from '../../model/card.model';
import { ListItemComponent } from '../list-item/list-item.component';

@Component({
  selector: 'app-card',
  template: `
    <div
      class="flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4"
      [class]="customClass()">
      <ng-content />
      <section>
        @for (item of list(); track item) {
          <app-list-item [name]="item.firstName" [id]="item.id"></app-list-item>
        }
      </section>

      <button
        class="rounded-sm border border-blue-500 bg-blue-300 p-2"
        (click)="addNewItem()">
        Add
      </button>
    </div>
  `,
  imports: [ListItemComponent],
})
export class CardComponent {
  public cardStore = inject(CardStore);

  readonly list = input<any[] | null>(null);
  readonly customClass = input('');
  readonly randCallback = input(() => {});

  CardType = CardType;

  addNewItem() {
    this.cardStore.addOne(this.randCallback());
  }
}
