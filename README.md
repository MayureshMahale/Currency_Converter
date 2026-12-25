# 💱 Currency Converter

A web-based currency converter built using HTML, CSS, and JavaScript. It fetches exchange rates from an external API and allows users to convert amounts between supported currencies.

##Live demo
https://mayureshmahale.github.io/Currency_Converter/

## Features

- Supports 24 currency codes.
- Fetches exchange rates using the Exchange Rate API.
- Displays country flags using FlagsAPI.
- Allows users to select source and target currencies.
- Includes a currency-swap button.
- Displays the converted amount up to two decimal places.
- Shows an error message if exchange-rate fetching fails.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Exchange Rate API
- FlagsAPI

## Project Workflow

1. **Page Initialization:** The webpage loads the currency converter interface.
2. **Currency Dropdowns:** JavaScript populates the dropdown menus using the currency codes defined in `codes.js`.
3. **Currency Selection:** The user selects the source and target currencies. The corresponding flags are updated.
4. **Fetch Exchange Rates:** JavaScript uses the Fetch API to retrieve exchange rates from `https://open.er-api.com/v6/latest/USD`.
5. **Calculate Conversion:** The entered amount is converted using the fetched rates and the selected currencies.
6. **Display Result:** The converted amount is displayed on the webpage, rounded to two decimal places.
7. **Swap Currencies:** The swap button exchanges the selected currencies and updates the conversion result.

## Project Files

- `index.html` – Defines the webpage structure and input controls.
- `style.css` – Handles the webpage styling and layout.
- `app.js` – Implements currency selection, API requests, conversion calculations, flag updates, and currency swapping.
- `codes.js` – Contains the supported currency codes and their corresponding country codes.
