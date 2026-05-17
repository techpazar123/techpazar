"use client";

/**
 * Admin - Ürün Düzenle
 */

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ProductForm } from "@/components/admin/product-form";
import { getProductById } from "@/lib/products-store";
import { Product } from "@/types";
import { Card } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!params?.id) return;
    const p = getProductById(params.id);
    setProduct(p);
    setLoaded(true);
  }, [params?.id]);

  if (!loaded) {
    return <div className="text-slate-500">Yükleniyor...</div>;
  }

  if (!product) {
    return (
      <Card className="p-10 text-center">
        <AlertCircle className="h-10 w-10 text-rose-400 mx-auto mb-3" />
        <h2 className="text-xl font-semibold text-slate-900 mb-2">
          Ürün bulunamadı
        </h2>
        <p className="text-slate-500 mb-4">
          Bu ID ile bir ürün bulunamadı veya silinmiş olabilir.
        </p>
        <Link href="/admin/products">
          <Button variant="primary">Ürünlere Dön</Button>
        </Link>
      </Card>
    );
  }

  return <ProductForm mode="edit" initialData={product} />;
}
