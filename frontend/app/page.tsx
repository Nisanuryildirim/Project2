"use client";

import { FormEvent, useEffect, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type Product = {
  id: string;
  productName: string;
  category: string;
  variant: string;
  stock: number;
  price: number;
};

type Inventory = {
  id: string;
  productId: string;
  stock: number;
  demand: number;
  distributionStatus: string;
};

type Notification = {
  id: string;
  productId: string;
  email: string;
  message: string;
  sent: boolean;
};

const productApi = "http://localhost:8081/products";
const inventoryApi = "http://localhost:8082/inventory";
const notificationApi = "http://localhost:8083/notifications";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [inventories, setInventories] = useState<Inventory[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [variant, setVariant] = useState("");
  const [productStock, setProductStock] = useState("");
  const [price, setPrice] = useState("");

  const [inventoryProductId, setInventoryProductId] = useState("");
  const [inventoryStock, setInventoryStock] = useState("");
  const [demand, setDemand] = useState("");
  const [distributionStatus, setDistributionStatus] = useState("");
  const [alertEmail, setAlertEmail] = useState("");

  const [message, setMessage] = useState("");

  async function getProducts() {
    try {
      const response = await fetch(productApi);

      if (!response.ok) {
        return;
      }

      const data = await response.json();
      setProducts(data);
    } catch {
      setMessage("Ürün servisine bağlanılamadı.");
    }
  }

  async function getInventories() {
    try {
      const response = await fetch(inventoryApi);

      if (!response.ok) {
        return;
      }

      const data = await response.json();
      setInventories(data);
    } catch {
      setMessage("Stok servisine bağlanılamadı.");
    }
  }

  async function getNotifications() {
    try {
      const response = await fetch(notificationApi);

      if (!response.ok) {
        return;
      }

      const data = await response.json();
      setNotifications(data);
    } catch {
      setMessage("Bildirim servisine bağlanılamadı.");
    }
  }

  useEffect(() => {
    getProducts();
    getInventories();
    getNotifications();
  }, []);

  async function addProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      productName.trim() === "" ||
      category.trim() === "" ||
      variant.trim() === "" ||
      productStock.trim() === "" ||
      price.trim() === ""
    ) {
      setMessage("Ürün alanlarını eksiksiz doldurun.");
      return;
    }

    const newProduct = {
      productName,
      category,
      variant,
      stock: Number(productStock),
      price: Number(price),
    };

    try {
      const response = await fetch(productApi, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProduct),
      });

      if (!response.ok) {
        setMessage("Ürün eklenemedi.");
        return;
      }

      setMessage("Ürün başarıyla eklendi.");

      setProductName("");
      setCategory("");
      setVariant("");
      setProductStock("");
      setPrice("");

      getProducts();
    } catch {
      setMessage("Ürün servisine bağlanılamadı.");
    }
  }

  async function createCriticalStockNotification(
    productId: string,
    stock: number,
    email: string,
  ) {
    const notification = {
      productId,
      email,
      message: `${productId} ürününün stok miktarı ${stock} adede düştü.`,
      sent: false,
    };

    await fetch(notificationApi, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(notification),
    });

    getNotifications();
  }

  async function addInventory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      inventoryProductId.trim() === "" ||
      inventoryStock.trim() === "" ||
      demand.trim() === "" ||
      distributionStatus.trim() === ""
    ) {
      setMessage("Stok alanlarını eksiksiz doldurun.");
      return;
    }

    const stockNumber = Number(inventoryStock);

    const newInventory = {
      productId: inventoryProductId,
      stock: stockNumber,
      demand: Number(demand),
      distributionStatus,
    };

    try {
      const response = await fetch(inventoryApi, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newInventory),
      });

      if (!response.ok) {
        setMessage("Stok kaydı eklenemedi.");
        return;
      }

      if (stockNumber < 5 && alertEmail.trim() !== "") {
        await createCriticalStockNotification(
          inventoryProductId,
          stockNumber,
          alertEmail,
        );

        setMessage("Stok kaydı ve kritik stok bildirimi oluşturuldu.");
      } else {
        setMessage("Stok kaydı başarıyla oluşturuldu.");
      }

      setInventoryProductId("");
      setInventoryStock("");
      setDemand("");
      setDistributionStatus("");
      setAlertEmail("");

      getInventories();
    } catch {
      setMessage("Stok servisine bağlanılamadı.");
    }
  }

  async function deleteProduct(id: string) {
    const answer = confirm("Bu ürünü silmek istediğinize emin misiniz?");

    if (!answer) {
      return;
    }

    await fetch(`${productApi}/${id}`, {
      method: "DELETE",
    });

    setMessage("Ürün silindi.");
    getProducts();
  }

  async function deleteInventory(id: string) {
    const answer = confirm("Bu stok kaydı silinsin mi?");

    if (!answer) {
      return;
    }

    await fetch(`${inventoryApi}/${id}`, {
      method: "DELETE",
    });

    setMessage("Stok kaydı silindi.");
    getInventories();
  }

  async function deleteNotification(id: string) {
    await fetch(`${notificationApi}/${id}`, {
      method: "DELETE",
    });

    setMessage("Bildirim silindi.");
    getNotifications();
  }

  const criticalStockCount = inventories.filter(
    (inventory) => inventory.stock < 5,
  ).length;

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 rounded-2xl bg-slate-900 px-6 py-10 text-white shadow-lg">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-300">
            Rafora Bilişim
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            Tedarik Yönetim Sistemi
          </h1>

          <p className="mt-3 text-slate-300">
            Ürün, stok, talep, dağıtım ve bildirim yönetim paneli
          </p>
        </header>

        <section className="mb-8 grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Ürünler</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-4xl font-bold">{products.length}</p>
              <p className="mt-2 text-sm text-slate-500">
                Sistemde kayıtlı ürün
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Stok Kayıtları</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-4xl font-bold">{inventories.length}</p>
              <p className="mt-2 text-sm text-slate-500">
                Toplam stok kaydı
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Kritik Stok</CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-4xl font-bold">{criticalStockCount}</p>
              <p className="mt-2 text-sm text-slate-500">
                Stoku 5’in altında olan kayıt
              </p>
            </CardContent>
          </Card>
        </section>

        {message !== "" && (
          <p className="mb-6 rounded-lg bg-white p-4 text-center text-sm shadow">
            {message}
          </p>
        )}

        <section className="mb-10 grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Yeni Ürün Ekle</CardTitle>
            </CardHeader>

            <CardContent>
              <form className="space-y-4" onSubmit={addProduct}>
                <Input
                  placeholder="Ürün adı"
                  value={productName}
                  onChange={(event) => setProductName(event.target.value)}
                />

                <Input
                  placeholder="Kategori"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                />

                <Input
                  placeholder="Varyant"
                  value={variant}
                  onChange={(event) => setVariant(event.target.value)}
                />

                <Input
                  min="0"
                  type="number"
                  placeholder="Stok miktarı"
                  value={productStock}
                  onChange={(event) => setProductStock(event.target.value)}
                />

                <Input
                  min="0"
                  type="number"
                  placeholder="Birim fiyat"
                  value={price}
                  onChange={(event) => setPrice(event.target.value)}
                />

                <Button className="w-full" type="submit">
                  Ürün Ekle
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Stok ve Talep Kaydı</CardTitle>
            </CardHeader>

            <CardContent>
              <form className="space-y-4" onSubmit={addInventory}>
                <Input
                  placeholder="Ürün kimliği veya varyant kodu"
                  value={inventoryProductId}
                  onChange={(event) =>
                    setInventoryProductId(event.target.value)
                  }
                />

                <Input
                  min="0"
                  type="number"
                  placeholder="Stok miktarı"
                  value={inventoryStock}
                  onChange={(event) =>
                    setInventoryStock(event.target.value)
                  }
                />

                <Input
                  min="0"
                  type="number"
                  placeholder="Talep miktarı"
                  value={demand}
                  onChange={(event) => setDemand(event.target.value)}
                />

                <Input
                  placeholder="Dağıtım durumu"
                  value={distributionStatus}
                  onChange={(event) =>
                    setDistributionStatus(event.target.value)
                  }
                />

                <Input
                  type="email"
                  placeholder="Kritik stok bildirim e-postası"
                  value={alertEmail}
                  onChange={(event) => setAlertEmail(event.target.value)}
                />

                <Button className="w-full" type="submit">
                  Stok Kaydı Oluştur
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-bold">Ürün Listesi</h2>

          {products.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-slate-500">
                Henüz ürün kaydı bulunmuyor.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <Card key={product.id}>
                  <CardHeader>
                    <Badge className="w-fit">{product.category}</Badge>
                    <CardTitle>{product.productName}</CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-2">
                    <p>Varyant: {product.variant}</p>
                    <p>Stok: {product.stock}</p>
                    <p>Fiyat: {product.price.toLocaleString("tr-TR")} TL</p>

                    <Button
                      className="mt-3 w-full"
                      variant="destructive"
                      onClick={() => deleteProduct(product.id)}
                    >
                      Ürünü Sil
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <section className="mb-10">
          <h2 className="mb-4 text-2xl font-bold">Stok ve Dağıtım</h2>

          {inventories.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-slate-500">
                Henüz stok kaydı bulunmuyor.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {inventories.map((inventory) => (
                <Card key={inventory.id}>
                  <CardHeader>
                    <Badge
                      variant={
                        inventory.stock < 5 ? "destructive" : "secondary"
                      }
                    >
                      {inventory.stock < 5 ? "Kritik Stok" : "Stok Yeterli"}
                    </Badge>

                    <CardTitle>{inventory.productId}</CardTitle>
                  </CardHeader>

                  <CardContent className="space-y-2">
                    <p>Stok: {inventory.stock}</p>
                    <p>Talep: {inventory.demand}</p>
                    <p>Dağıtım: {inventory.distributionStatus}</p>

                    <Button
                      className="mt-3 w-full"
                      variant="outline"
                      onClick={() => deleteInventory(inventory.id)}
                    >
                      Kaydı Sil
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-bold">
            Kritik Stok Bildirimleri
          </h2>

          {notifications.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-slate-500">
                Henüz bildirim bulunmuyor.
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {notifications.map((notification) => (
                <Card key={notification.id}>
                  <CardContent className="flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="font-semibold">
                        {notification.productId}
                      </p>

                      <p className="mt-1 text-sm text-slate-600">
                        {notification.message}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        Alıcı: {notification.email}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          notification.sent ? "secondary" : "destructive"
                        }
                      >
                        {notification.sent
                          ? "Gönderildi"
                          : "Gönderim Bekliyor"}
                      </Badge>

                      <Button
                        variant="outline"
                        onClick={() =>
                          deleteNotification(notification.id)
                        }
                      >
                        Sil
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}