/**
 * Decorator Pattern - Exemplo simples
 * Cenário: pedido com "extras" encadeáveis (frete, embalagem, seguro, cupom)
 */

interface PricedItem {
  getDescription(): string;
  getTotal(): number;
}

// Componente concreto (base)
class Order implements PricedItem {
  constructor(private readonly items: Array<{ name: string; price: number }>) {}

  getDescription(): string {
    const names = this.items.map((i) => i.name).join(", ");
    return `Pedido: ${names}`;
  }

  getTotal(): number {
    return this.items.reduce((sum, i) => sum + i.price, 0);
  }
}

// Decorator base (mantém referência para o objeto embrulhado)
abstract class OrderDecorator implements PricedItem {
  constructor(protected readonly wrappee: PricedItem) {}

  getDescription(): string {
    return this.wrappee.getDescription();
  }

  getTotal(): number {
    return this.wrappee.getTotal();
  }
}

// ===== Decorators concretos =====

class ShippingDecorator extends OrderDecorator {
  constructor(wrappee: PricedItem, private readonly shippingFee: number) {
    super(wrappee);
  }

  override getDescription(): string {
    return `${super.getDescription()} + Frete (R$ ${this.shippingFee.toFixed(2)})`;
  }

  override getTotal(): number {
    return super.getTotal() + this.shippingFee;
  }
}

class GiftWrapDecorator extends OrderDecorator {
  constructor(wrappee: PricedItem, private readonly wrapFee: number) {
    super(wrappee);
  }

  override getDescription(): string {
    return `${super.getDescription()} + Embalagem premium (R$ ${this.wrapFee.toFixed(2)})`;
  }

  override getTotal(): number {
    return super.getTotal() + this.wrapFee;
  }
}

class InsuranceDecorator extends OrderDecorator {
  constructor(wrappee: PricedItem, private readonly percent: number) {
    super(wrappee);
  }

  override getDescription(): string {
    return `${super.getDescription()} + Seguro (${(this.percent * 100).toFixed(0)}%)`;
  }

  override getTotal(): number {
    return super.getTotal() * (1 + this.percent);
  }
}

class CouponDecorator extends OrderDecorator {
  constructor(wrappee: PricedItem, private readonly discountPercent: number) {
    super(wrappee);
  }

  override getDescription(): string {
    return `${super.getDescription()} + Cupom (-${(this.discountPercent * 100).toFixed(0)}%)`;
  }

  override getTotal(): number {
    return super.getTotal() * (1 - this.discountPercent);
  }
}

// ===== Demo =====

function money(v: number) {
  return `R$ ${v.toFixed(2)}`;
}

const baseOrder: PricedItem = new Order([
  { name: "Booster Pokémon", price: 25 },
  { name: "Sleeves", price: 18 }
]);

// Encadeando decorators (ordem importa!)
const finalOrder: PricedItem =
  new CouponDecorator(
    new InsuranceDecorator(
      new GiftWrapDecorator(
        new ShippingDecorator(baseOrder, 12), // + frete
        6 // + embalagem
      ),
      0.05 // +5% seguro
    ),
    0.10 // -10% cupom
  );

console.log(finalOrder.getDescription());
console.log("Total:", money(finalOrder.getTotal()));
