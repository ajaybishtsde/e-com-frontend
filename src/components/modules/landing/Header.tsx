"use client";
import Link from "next/link";
import styles from "./header.module.scss";
import { LayoutDashboard, ShoppingCart } from "lucide-react";
import { useCart } from "@/src/hooks/useCart";
import { useAuth } from "@/src/hooks/useAuth";
function Header() {
  const { totalItem } = useCart();

  const { isAuthenticated, isLoading, error, user } = useAuth();

  const handleDashoardClick = () => {
    // navigate to dashboard
  };

  const handleLogout = () => {
    // handle logout
  };

  return (
    <div className={styles.header}>
      <div className={styles.container}>
        {/* logo */}
        <Link href="/" className={styles.logo}>
          <span className={styles.logoP}>P</span>GLAMUP
        </Link>
        {/* icons */}
        <div className={styles.actions}>
          <Link href="/" className={styles.cartButton}>
            <ShoppingCart size={20} />
            {totalItem > 0 && (
              <span className={styles.totalItem}>{totalItem}</span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <LayoutDashboard onClick={handleDashoardClick} />
              <button onClick={handleLogout} className={styles.logoutButton}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button onClick={handleLogout} className={styles.loginButton}>
                Login
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
