import { Offcanvas, OffcanvasHeader, OffcanvasTitle } from "react-bootstrap";
import { useShoppingCart } from "../context/ShoppingCartContext";

type ShoppingCartProps = {
    isOpen: boolean
}

export function ShoppingCart({isOpen}: ShoppingCartProps) {
    const {cartClose} = useShoppingCart()
    return (
    <Offcanvas show={isOpen} onHide={cartClose} placement="end">
        <OffcanvasHeader closeButton>
            <OffcanvasTitle>Cart</OffcanvasTitle>
        </OffcanvasHeader>
    </Offcanvas>
    )
}