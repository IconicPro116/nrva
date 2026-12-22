import Link from "next/link";
import { Icon } from "@/components/icons";
export default function NotFound() { return <div className="commerce-page page-shell"><div className="empty-commerce"><span className="empty-commerce-icon">404</span><p className="eyebrow">This page took a different turn</p><h2>Nothing to see here.</h2><p>The piece or page you’re looking for may have moved. The NØRVA edit is still here.</p><Link href="/shop" className="button button-dark">Explore the collection <Icon name="arrow-right" size={16} /></Link></div></div>; }
