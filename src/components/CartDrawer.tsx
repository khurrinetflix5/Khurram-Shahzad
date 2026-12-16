import { Check, Copy, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { formatPrice, RESTAURANT_INFO } from '../data/menuData';
import type { CartItem, ServiceType } from '../types/menu';
import { FoodImage } from './FoodImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

const SERVICE_OPTIONS: ServiceType[] = ['Dine In', 'Take Away', 'Home Delivery'];

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [serviceType, setServiceType] = useState<ServiceType>('Home Delivery');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [validationError, setValidationError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length === 0 && step === 'checkout') {
      setStep('cart');
    }
  }, [items.length, step]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const knownSubtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + (item.unitPrice !== null ? item.unitPrice * item.quantity : 0),
        0
      ),
    [items]
  );

  const hasUnpricedItems = useMemo(
    () => items.some((item) => item.unitPrice === null),
    [items]
  );

  const whatsappMessage = useMemo(() => {
    const lines: string[] = [
      'Hello MIDTOWN, I would like to place an order:',
      '',
      `Customer Name: ${customerName.trim() || '[Name]'}`,
      `Order Type: ${serviceType}`,
    ];

    if (serviceType === 'Home Delivery') {
      lines.push(`Delivery Address: ${deliveryAddress.trim() || '[Address]'}`);
    } else if (deliveryAddress.trim()) {
      lines.push(`Details: ${deliveryAddress.trim()}`);
    }

    lines.push('', 'Order Items:');
    items.forEach((item, index) => {
      const variant = item.variantLabel ? ` (${item.variantLabel})` : '';
      const lineTotal =
        item.unitPrice !== null
          ? `Rs. ${(item.unitPrice * item.quantity).toLocaleString('en-PK')}`
          : 'Confirm price on WhatsApp';
      lines.push(`${index + 1}. ${item.quantity}x ${item.name}${variant} — ${lineTotal}`);
    });

    lines.push('');
    if (hasUnpricedItems) {
      lines.push(
        `Known Subtotal: Rs. ${knownSubtotal.toLocaleString('en-PK')} (+ unpriced pizza items to be confirmed)`
      );
    } else {
      lines.push(`Total: Rs. ${knownSubtotal.toLocaleString('en-PK')}`);
    }

    if (orderNotes.trim()) {
      lines.push(`Notes: ${orderNotes.trim()}`);
    }

    return lines.join('\n');
  }, [customerName, serviceType, deliveryAddress, items, hasUnpricedItems, knownSubtotal, orderNotes]);

  const isFormValid = useMemo(() => {
    if (!customerName.trim()) return false;
    if (serviceType === 'Home Delivery' && !deliveryAddress.trim()) return false;
    return items.length > 0;
  }, [customerName, serviceType, deliveryAddress, items.length]);

  const whatsappHref = useMemo(
    () =>
      `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`,
    [whatsappMessage]
  );

  const handleCheckoutAttempt = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!customerName.trim()) {
      event.preventDefault();
      setValidationError('Please enter your name before sending the order.');
      return;
    }
    if (serviceType === 'Home Delivery' && !deliveryAddress.trim()) {
      event.preventDefault();
      setValidationError('Please enter your delivery address for Home Delivery.');
      return;
    }
    setValidationError('');
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setValidationError('Unable to copy automatically. Please use the Send on WhatsApp button.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/55 backdrop-blur-xs transition-opacity"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Order Cart and WhatsApp Checkout"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF8F6] shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-black/10 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#7C1120]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#141112]">
              {step === 'cart' ? 'Your Order' : 'WhatsApp Checkout'}
            </h2>
            {totalCount > 0 && (
              <span className="tabular-nums text-xs font-semibold text-[#5C5355]">
                ({totalCount} {totalCount === 1 ? 'item' : 'items'})
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#5C5355] hover:bg-black/5 hover:text-[#141112] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F3EFEC] text-[#7C1120]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#141112]">
                Your order cart is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#5C5355]">
                Browse Special Deals or select items from the menu to build your MidTown order.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[42px] items-center rounded-lg bg-[#7C1120] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#580B16] cursor-pointer"
              >
                Browse Menu
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-[#5C5355]">Order Items</p>
                <button
                  type="button"
                  onClick={onClearCart}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C1120] hover:underline cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear Cart</span>
                </button>
              </div>

              <ul className="space-y-3">
                {items.map((item) => {
                  const lineTotal =
                    item.unitPrice !== null ? item.unitPrice * item.quantity : null;
                  return (
                    <li
                      key={item.cartKey}
                      className="flex gap-3.5 rounded-xl border border-black/8 bg-white p-3.5"
                    >
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#F3EFEC]">
                        <FoodImage
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate font-display text-sm font-bold text-[#141112]">
                              {item.name}
                            </p>
                            <p className="text-xs text-[#5C5355]">
                              {item.variantLabel
                                ? `${item.categoryLabel} · ${item.variantLabel}`
                                : item.categoryLabel}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            aria-label={`Remove ${item.name}`}
                            className="rounded p-1 text-[#5C5355] hover:bg-black/5 hover:text-[#7C1120] cursor-pointer"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-lg border border-black/10 bg-[#FAF8F6]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="flex h-8 w-8 items-center justify-center text-[#141112] hover:bg-black/5 cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="tabular-nums min-w-[28px] text-center text-xs font-bold text-[#141112]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex h-8 w-8 items-center justify-center text-[#141112] hover:bg-black/5 cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="tabular-nums text-sm font-bold text-[#141112]">
                            {formatPrice(lineTotal)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Compact Order Summary */}
              <div className="rounded-xl border border-black/8 bg-white p-4">
                <div className="flex items-center justify-between border-b border-black/8 pb-2.5">
                  <h3 className="font-display text-sm font-bold text-[#141112]">Order Summary</h3>
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="text-xs font-semibold text-[#7C1120] hover:underline cursor-pointer"
                  >
                    Edit Items
                  </button>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-[#3F383A]">
                  {items.map((item) => (
                    <li key={item.cartKey} className="flex justify-between gap-3">
                      <span className="truncate">
                        {item.quantity}x {item.name}
                        {item.variantLabel ? ` (${item.variantLabel})` : ''}
                      </span>
                      <span className="tabular-nums shrink-0 font-semibold text-[#141112]">
                        {item.unitPrice !== null
                          ? formatPrice(item.unitPrice * item.quantity)
                          : 'Confirm'}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-baseline justify-between border-t border-black/8 pt-2.5 text-sm font-bold text-[#141112]">
                  <span>{hasUnpricedItems ? 'Known Subtotal' : 'Order Total'}</span>
                  <span className="tabular-nums text-[#7C1120]">
                    {formatPrice(knownSubtotal)}
                  </span>
                </div>
              </div>

              {/* Customer Details Form */}
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-semibold text-[#141112]"
                  >
                    Your Name <span className="text-[#7C1120]">*</span>
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (validationError) setValidationError('');
                    }}
                    placeholder="Enter your full name"
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 bg-white px-3.5 text-sm text-[#141112] placeholder:text-[#5C5355] focus:border-[#7C1120] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#141112]">
                    Service Type
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5 rounded-lg bg-[#EAE3DF] p-1">
                    {SERVICE_OPTIONS.map((option) => {
                      const active = serviceType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setServiceType(option);
                            if (validationError) setValidationError('');
                          }}
                          className={`min-h-[40px] rounded-md px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-white text-[#7C1120] shadow-sm'
                              : 'text-[#5C5355] hover:text-[#141112]'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="delivery-address"
                    className="block text-xs font-semibold text-[#141112]"
                  >
                    {serviceType === 'Home Delivery' ? (
                      <>
                        Delivery Address <span className="text-[#7C1120]">*</span>
                      </>
                    ) : (
                      'Pickup / Table Note (Optional)'
                    )}
                  </label>
                  <textarea
                    id="delivery-address"
                    rows={2}
                    value={deliveryAddress}
                    onChange={(e) => {
                      setDeliveryAddress(e.target.value);
                      if (validationError) setValidationError('');
                    }}
                    placeholder={
                      serviceType === 'Home Delivery'
                        ? 'House / Street / Landmark in Kallar Syedan'
                        : 'Optional arrival time or seating note'
                    }
                    className="mt-1.5 w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-sm text-[#141112] placeholder:text-[#5C5355] focus:border-[#7C1120] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-xs font-semibold text-[#141112]"
                  >
                    Special Instructions (Optional)
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Spice preference, flavor choice for deal pizzas, etc."
                    className="mt-1.5 min-h-[42px] w-full rounded-lg border border-black/15 bg-white px-3.5 text-sm text-[#141112] placeholder:text-[#5C5355] focus:border-[#7C1120] focus:outline-none"
                  />
                </div>
              </div>

              {validationError && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#7C1120]/30 bg-[#7C1120]/8 px-3.5 py-2.5 text-xs font-medium text-[#7C1120]"
                >
                  {validationError}
                </div>
              )}

              {/* Message Preview */}
              <div className="rounded-xl border border-black/8 bg-white p-3.5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5C5355]">
                    WhatsApp Message Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#7C1120] hover:underline cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Text</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="max-h-36 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#3F383A]">
                  {whatsappMessage}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-black/10 bg-white p-5">
            {step === 'cart' ? (
              <>
                <div className="mb-4 space-y-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm font-medium text-[#5C5355]">
                      {hasUnpricedItems ? 'Known Subtotal' : 'Subtotal'}
                    </span>
                    <span className="tabular-nums text-xl font-bold text-[#141112]">
                      {formatPrice(knownSubtotal)}
                    </span>
                  </div>
                  {hasUnpricedItems && (
                    <p className="text-xs text-[#7C1120]">
                      Includes pizza size(s) whose final price will be confirmed on WhatsApp.
                    </p>
                  )}
                  <p className="text-xs text-[#5C5355]">
                    Free Home Delivery · Dine In · Take Away
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#7C1120] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#580B16] cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                </button>
              </>
            ) : (
              <div className="space-y-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCheckoutAttempt}
                  aria-disabled={!isFormValid}
                  className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white transition-colors ${
                    isFormValid
                      ? 'bg-[#7C1120] hover:bg-[#580B16]'
                      : 'bg-[#7C1120]/65 hover:bg-[#7C1120]/75'
                  }`}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Send Order on WhatsApp</span>
                </a>
                <p className="text-center text-xs leading-relaxed text-[#5C5355]">
                  Opens WhatsApp ({RESTAURANT_INFO.phoneDisplay}) with your order details to
                  confirm directly with MidTown.
                </p>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
