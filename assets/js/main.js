document.addEventListener("DOMContentLoaded", function () {
  "use strict";

  /* ===== Мобильное меню ===== */
  var burger = document.querySelector(".header__burger");
  var mobileMenu = document.getElementById("mobileMenu");

  function closeMenu() {
    mobileMenu.hidden = true;
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Открыть меню");
  }

  burger.addEventListener("click", function () {
    var willOpen = mobileMenu.hidden;
    mobileMenu.hidden = !willOpen;
    burger.setAttribute("aria-expanded", String(willOpen));
    burger.setAttribute("aria-label", willOpen ? "Закрыть меню" : "Открыть меню");
  });

  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  /* ===== Конструктор букетов ===== */
  var cartCounts = document.querySelectorAll("[data-cart-count]");
  var cartSum = document.querySelector("[data-cart-sum]");

  function formatSum(value) {
    return value.toLocaleString("ru-RU") + " ₽";
  }

  function updateCart() {
    var count = 0;
    var sum = 0;
    document.querySelectorAll(".product.selected").forEach(function (product) {
      var qty = parseInt(product.querySelector(".product__qty span").textContent, 10);
      count += qty;
      sum += qty * parseInt(product.dataset.price, 10);
    });
    cartCounts.forEach(function (el) { el.textContent = count; });
    cartSum.textContent = formatSum(sum);
  }

  function selectProduct(product) {
    product.classList.add("selected");
    product.querySelector(".product__qty").hidden = false;
    updateCart();
  }

  function deselectProduct(product) {
    product.classList.remove("selected");
    var qty = product.querySelector(".product__qty");
    qty.hidden = true;
    qty.querySelector("span").textContent = "1";
    updateCart();
  }

  document.querySelectorAll(".product").forEach(function (product) {
    var imgWrap = product.querySelector(".product__imgwrap");
    var check = product.querySelector(".product__check");
    var qty = product.querySelector(".product__qty");
    var qtyValue = qty.querySelector("span");

    check.addEventListener("click", function () {
      selectProduct(product);
    });

    imgWrap.addEventListener("click", function (event) {
      if (event.target.closest(".product__qty") || event.target.closest(".product__check")) {
        return;
      }
      if (product.classList.contains("selected")) {
        deselectProduct(product);
      } else {
        selectProduct(product);
      }
    });

    qty.querySelectorAll("button").forEach(function (button) {
      button.addEventListener("click", function () {
        var next = parseInt(qtyValue.textContent, 10) + parseInt(button.dataset.step, 10);
        if (next < 1) {
          deselectProduct(product);
          return;
        }
        qtyValue.textContent = next;
        updateCart();
      });
    });
  });

  updateCart();

  /* ===== Кнопка «в разработке» ===== */
  var devButton = document.querySelector(".btn--pink");
  var devNote = document.getElementById("devNote");

  devButton.addEventListener("click", function () {
    devNote.classList.remove("pulse");
    void devNote.offsetWidth;
    devNote.classList.add("pulse");
  });

  /* ===== Модальное окно и форма заказа ===== */
  var modal = document.getElementById("orderModal");
  var form = document.getElementById("orderForm");
  var success = modal.querySelector(".modal__success");
  var submitButton = form.querySelector(".order-form__submit");
  var submitDefaultText = submitButton.textContent;

  function openModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeMenu();
    form.querySelector("input").focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    form.hidden = false;
    success.hidden = true;
    form.reset();
    submitButton.disabled = false;
    submitButton.textContent = submitDefaultText;
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (button) {
    button.addEventListener("click", openModal);
  });

  modal.querySelectorAll("[data-modal-close]").forEach(function (element) {
    element.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    submitButton.disabled = true;
    submitButton.textContent = "Отправляем...";
    setTimeout(function () {
      form.hidden = true;
      success.hidden = false;
    }, 900);
  });
});
