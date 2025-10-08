=== International Telephone Box ===
Contributors: abanob0adel
Tags: telephone, international, phone, validation, formatting
Requires at least: 5.0
Tested up to: 6.8
Stable tag: 1.1.5
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A WordPress plugin for handling international telephone numbers with validation and formatting.

== Description ==

International Telephone Box is a WordPress plugin that provides a robust solution for handling international telephone numbers in your WordPress website. It includes:

* International telephone number validation
* Country code selection
* Phone number formatting
* Mobile-friendly interface
* Customizable appearance

== Installation ==

1. Upload the `international-telephone-box` folder to the `/wp-content/plugins/` directory.
2. Activate the plugin through the 'Plugins' menu in WordPress.
3. Configure the plugin settings under Settings > International Telephone Box.

== Frequently Asked Questions ==

= Does this plugin support all countries? =
Yes, the plugin supports all international telephone number formats.

= Can I customize the appearance? =
Yes, you can customize the appearance through the plugin settings or by using custom CSS.

== Included Libraries ==

This plugin includes the following libraries:

* intl-tel-input (v17.0.19) - MIT License
  - Source: https://github.com/jackocnr/intl-tel-input
  - Copyright (c) 2013–2023 Jack O'Connor

* jQuery - MIT License
  - Source: https://jquery.org/
  - Copyright (c) OpenJS

== External Services ==

This plugin connects to the following external service:

* **IPAPI** - Used to automatically detect the user's country based on IP address to preselect the country code field.
  - What is sent: The plugin sends a request to `https://ipapi.co/json` to retrieve the user's country and location data (IP-based).
  - No personally identifiable data is stored or logged.
  - Terms: https://ipapi.co/terms/
  - Privacy: https://ipapi.co/privacy/

== Changelog ==

= 1.1.5 =
* Removed Israel from the country list.

= 1.1.4 =
* Fixed popup display issues.

= 1.1.3 =
* Fixed a global issue.

= 1.1.2 =
* Improved design and layout.

= 1.1.1 =
* Removed all external JS/CSS dependencies.

= 1.1.0 =
* Fixed bugs.

= 1.0.0 =
* Initial release.


== Upgrade Notice ==

= 1.1.5 =
Removes Israel from the country list.

= 1.1.4 =
Fixes popup display issues.

= 1.1.3 =
Fixes a global issue affecting some installs.

= 1.1.2 =
Improves design and layout.

= 1.1.1 =
Removes externally loaded assets to avoid remote dependency issues.