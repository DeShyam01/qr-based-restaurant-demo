
export function sendWhatsAppOrder(orderDetails) {
    const {
        name,
        address,
        pickupTime,
        deliveryMethod,
        cart
    } = orderDetails;

    // const phoneNumber = "9831753398"; // Restaurant WhatsApp number
    const phoneNumber = "916291195707"; // Restaurant WhatsApp number

    const orderItems = cart.map((item, index) => {
        return `${index + 1}. ${item.name}
   Quantity: ${item.quantity}
   Price: ₹${item.price} x ${item.quantity} = ₹${item.price * item.quantity}`;
    }).join("\n\n");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const message = `
*NEW ORDER - THE FOODPLEX*
━━━━━━━━━━━━━━━━━━

*Customer Details*
Name: ${name}
Order Type: ${deliveryMethod === "delivery" ? "Home Delivery" : "Pickup"}
${deliveryMethod === "delivery" ? `Address: ${address}` : `Pick Up Time: ${pickupTime}`}

*Order Items*
${orderItems}

━━━━━━━━━━━━━━━━━━
*Total Amount: ₹${total}*
━━━━━━━━━━━━━━━━━━

Please confirm my order.
`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    console.log(whatsappURL);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
}
