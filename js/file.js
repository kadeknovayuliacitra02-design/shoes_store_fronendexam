var product = new Vue({
    el: '#product',
    mounted() {
    },
    data: {
        cartPage: "cart.html",
        cart: [],
        stock: "Avaible",
        qty: 0,
        avaible: true,
        request: "",
        package: ["Normal", "Bubble Wrap", "Kotak Kayu"],
        pack: "",
        choosenSize: ["Pilih", "US5", "UK4", "EUR36", "JP24"],
        size: "Pilih",
        plusMessage: "Klik tombol ini atau tekan tombol panah ke atas pada kolom disamping!",
        minusMessage: "Klik tombol ini atau tekan tombol panah ke bawah pada kolom disamping!",
        selectedProduct: {},
        products: [
            {
                id: 1,
                productImage: "img/main7.jpg",
                productName: "Kids Pantofel",
                altText: " kids shoes",
                realPrice: 90000000,
                discountPrice: 50000000
            },
            {
                id: 2,
                productImage: "img/main8.jpg",
                productName: "White Sneakers",
                altText: "white shoes",
                realPrice: 50000000,
                discountPrice: 30000000
            },
            {
                id: 3,
                productImage: "img/mainnn.jpg",
                productName: "Running shoes",
                altText: "run shoes",
                realPrice: 150000000,
                discountPrice: 75000000
            },
            {
                id: 4,
                productImage: "img/main9.jpeg",
                productName: "Black Pantofel",
                altText: "black pantofel",
                realPrice: 30000000,
                discountPrice: 20000000
            },
            {
                id: 5,
                productImage: "img/blue.shoes.jpg",
                productName: "Blue Shoes",
                altText: "blue shoes",
                realPrice: 200000000,
                discountPrice: 100000000
            }
        ],
        productCart: [],
        spesification: [
            "10 Oz canvas upper material",
            "Canvas lining material",
            "Polyester flat laces",
            "Rubber foxing and outsole",
            "Custom woven label"
        ],
        sizeChart: [
            "US 5/UK4/EUR 36/JP 24",
            "US 6.5/UK 5.5/EUR 38/JP 25",
            "US 7/UK 6/EUR 39/JP 25.8",
            "US 8/UK 7/EUR 40/JP 26",
            "US 8/UK 7/EUR 41/JP 26.3",
            "US 11/UK 10.5/EUR 45/JP 29.5"
        ],
        colection: [
            "Sneakers",
            "Slip On",
            "Boots",
            "Pantofel"
        ],
        information: [
            "Hatarika",
            "Jl.Sudirman No.xx",
            "hatarika@gmail.com",
            "(021)5656xxx"
        ],
    },
    methods: {
        viewDetail(item) {
            this.selectedProduct = item
            var myModal = new bootstrap.Modal(document.getElementById('modalDetail'))
            myModal.show()
        },

        viewCart() {
            var newModal = new bootstrap.Modal(document.getElementById('cartModal'))
            newModal.show()
        },

        qty_plus() {
            this.qty += 1
        },
        qty_minus() {
            this.qty -= 1
        },
        quit() {
            var modalEl = document.getElementById('modalDetail');
            // check modal yang sudah ada
            var modalInstance = bootstrap.Modal.getInstance(modalEl);

            // Jika sudah ada instance, tutup modal
            if (modalInstance) {
                modalInstance.hide();
            }
        },
        quitCart() {
            var modalEl = document.getElementById('cartModal');
            // check modal yang sudah ada
            var modalInstance = bootstrap.Modal.getInstance(modalEl);

            // Jika sudah ada instance, tutup modal
            if (modalInstance) {
                modalInstance.hide();
            }
        },
        buyNow() {
            phone = "62895805000702";
            message =
                "Hallo, Saya ingin memesan Produk: " + this.selectedProduct.productName +
                "%0AUkuran: " + this.size +
                "%0AJumlah: " + this.qty +
                "%0ASpecial Request: " + (this.request || "-") +
                "%0APackaging: " + (this.pack || "Normal") +
                "%0A%0ATerimakasih";

            window.location.href = `https://wa.me/${phone}?text=${message}`;
            this.quit()
        },

        addToCart() {
            if (this.size === "" || this.qty === "" || this.pack === "") {
              return  alert("Please fill up your criteria");
            }
            let item = {
                productName: this.selectedProduct.productName,
                productImage: this.selectedProduct.productImage,
                size: this.size,
                quantity: this.qty,
                packaging: this.pack || '',
                note: this.request || '-',
                price: this.selectedProduct.discountPrice
            };
            this.cart.push(item);
            this.quit()

            this.size = ""
            this.qty = ""
            this.pack = ""
            this.request = ""
        },
        removeItem(index) {
            this.cart.splice(index, 1);
        },

        buyCart() {
            this.cart = [];
            this.quitCart()
        },
        formatCurrency(price) {
           let  rupiah = new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
           });
          return rupiah.format(price)
           console.log(rupiah.format(price))
        }
    },



    computed: {
        totalPriceCart() {
            return this.cart.reduce((acc, item) => acc + item.quantity * item.price, 0);
        }
    },
})