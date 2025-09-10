export abstract class CardStore {
  abstract addAll(items: any[]): void;

  abstract addOne(item: any): void;

  abstract deleteOne(item: any): void;
}
