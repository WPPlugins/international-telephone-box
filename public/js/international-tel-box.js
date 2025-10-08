function initializeInternationalTelephoneBox(context = document) {
  const phoneInputs = context.querySelectorAll(
    'input[type="tel"]:not(.iti-initialized)'
  );

  phoneInputs.forEach(function (phoneInput) {
    phoneInput.classList.add("iti-initialized");

    const wrapper = document.createElement("div");
    wrapper.className = "phone-input-wrapper";
    phoneInput.parentNode.insertBefore(wrapper, phoneInput);
    wrapper.appendChild(phoneInput);

    const iti = window.intlTelInput(phoneInput, {
      initialCountry: "auto",
      separateDialCode: true,
      utilsScript:
        "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.19/js/utils.js",
      preferredCountries: ["eg"],
      formatOnDisplay: true,
      autoPlaceholder: "aggressive",
      dropdownContainer: document.body,
      allowDropdown: true,
      showFlags: true,
      nationalMode: false,
      hiddenInput: "full_phone",
      placeholderNumberType: "MOBILE",
      geoIpLookup: function (callback) {
        fetch("https://ipapi.co/json")
          .then((res) => res.json())
          .then((data) => callback(data.country_code))
          .catch(() => callback("eg"));
      },
    });

    phoneInput.addEventListener("blur", function () {
      if (!iti.isValidNumber()) {
        phoneInput.classList.add("error");
      } else {
        phoneInput.classList.remove("error");
        phoneInput.value = iti.getNumber();
      }
    });

    const form = phoneInput.closest("form");
    if (form) {
      form.addEventListener("submit", function (e) {
        if (!iti.isValidNumber()) {
          e.preventDefault();
          phoneInput.classList.add("error");
        }
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initializeInternationalTelephoneBox();

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1) {
          if (
            node.matches?.('input[type="tel"]') ||
            node.querySelector?.('input[type="tel"]')
          ) {
            initializeInternationalTelephoneBox(node);
          }
        }
      });
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
});
