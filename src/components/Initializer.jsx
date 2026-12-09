import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { loadCart } from "../../services/slices/cartSlices"; 
import { loadwishlist } from "../../services/slices/wishlistSlice";

function Initializer() {
  const dispatch = useDispatch();

  useEffect(() => {
    const loggedInUser = JSON.parse(
      localStorage.getItem("loggedInUser")
    );

    const username = loggedInUser?.username;

    if (username) {
      const savedCart =
        JSON.parse(localStorage.getItem(`cart_${username}`)) || [];

        const savedWishlist = 
        JSON.parse(localStorage.getItem(`wishlist_${username}`)) || [];


      dispatch(loadCart(savedCart));
      dispatch(loadwishlist(savedWishlist));
    } else {
      dispatch(loadCart([]));
      dispatch(loadwishlist([]))
    }
  }, [dispatch]);

  return null;
}

export default Initializer;