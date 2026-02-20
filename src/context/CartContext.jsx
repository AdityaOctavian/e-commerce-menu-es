import { createContext, useContext, useReducer, useState } from "react";

const CartContext = createContext();

const cartReducer = (state, action) => {
    switch (action.type) {
        case "ADD_TO_CART": {
            const existingIndex = state.findIndex(
                (item) => item.id === action.payload.id
            );
            if (existingIndex >= 0) {
                const newState = [...state];
                newState[existingIndex] = {
                    ...newState[existingIndex],
                    quantity: newState[existingIndex].quantity + 1,
                };
                return newState;
            }
            return [...state, { ...action.payload, quantity: 1 }];
        }
        case "REMOVE_FROM_CART":
            return state.filter((item) => item.id !== action.payload);
        case "UPDATE_QUANTITY": {
            if (action.payload.quantity <= 0) {
                return state.filter((item) => item.id !== action.payload.id);
            }
            return state.map((item) =>
                item.id === action.payload.id
                    ? { ...item, quantity: action.payload.quantity }
                    : item
            );
        }
        case "CLEAR_CART":
            return [];
        default:
            return state;
    }
};

export const CartProvider = ({ children }) => {
    const [cart, dispatch] = useReducer(cartReducer, []);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (product) => {
        dispatch({ type: "ADD_TO_CART", payload: product });
    };

    const removeFromCart = (productId) => {
        dispatch({ type: "REMOVE_FROM_CART", payload: productId });
    };

    const updateQuantity = (productId, quantity) => {
        dispatch({ type: "UPDATE_QUANTITY", payload: { id: productId, quantity } });
    };

    const clearCart = () => {
        dispatch({ type: "CLEAR_CART" });
    };

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cart,
                isCartOpen,
                setIsCartOpen,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                totalItems,
                totalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within CartProvider");
    }
    return context;
};
