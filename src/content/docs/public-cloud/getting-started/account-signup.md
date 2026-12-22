---
sidebar_position: 2
title: Account Signup
---

## ZSoftly Public Cloud Account Setup Guide

This guide provides a step-by-step tutorial to help you create a ZSoftly Public Cloud account, set
up billing, and verify your account.

:::tip[Start building for free]

With the Free Plan, eligible new accounts receive **CA$150 in credit** at registration and another
**CA$150** after they pass enhanced identity verification. Both credits share one validity period of
**183 days** from registration. See [Free Plan credit](#free-plan-credit).

:::

### Account and Project Structure

**One email address, one account.** Each email address maps to exactly one ZCP account. You cannot
register a second account with an address already in use.

**Use Projects for environment isolation.** Most teams need one account. Create separate
**Projects** inside it for `dev`, `stg`, and `prd`. Each Project gets its own resources, quotas, and
team membership. Resources in different Projects do not share networks or storage. See
[Projects](/public-cloud/projects) for details.

**Use separate accounts for hard isolation.** Some organizations need a complete boundary between
environments or business units: separate billing, separate IAM, and no shared resources. Create one
account per boundary. Because each account requires a unique email address, use plus-addressing if
your mail provider supports it:

| Account   | Email                   |
| --------- | ----------------------- |
| Account 1 | `company+1@example.com` |
| Account 2 | `company+2@example.com` |
| Account 3 | `company+3@example.com` |

All three addresses deliver to the same inbox. Each maps to a fully independent ZCP account with its
own billing and IAM.

### Register Account

- Go to the registration page at
  [cloud.zcp.zsoftly.ca/register](https://cloud.zcp.zsoftly.ca/register).
- Enter your name, email address, phone number, and a password, then accept the **Terms and
  Conditions**. You can also sign up with **GitHub** or **Google**.
- Click **Create Account** to proceed to the next step.

![ZCP registration page with the Create Your Account form](../../../../assets/account-signup/register-create-account.webp)

### Verify Your Email

- Check your email inbox for a verification email from ZSoftly Public Cloud containing a One-Time
  Password (OTP).
- Enter the **OTP** in the provided field on the website.
- Click **Verify** to confirm and proceed to the billing setup.

![Verification email containing the one-time password (OTP)](../../../../assets/account-signup/verify-email-otp.webp)

Once verified, ZSoftly Public Cloud sends a welcome email confirming your account is ready.

![Welcome email confirming the account is ready](../../../../assets/account-signup/welcome-email.webp)

### Set Up Billing Method

- After verifying your account, you'll be prompted to set up your billing information.
- Choose an account type:
  - **Individual**: For personal use. If you select Postpaid, your initial billing threshold is
    **CAD 100**. Enter details like your address.
  - **Company**: For organizational use. If you select Postpaid, your initial billing threshold is
    **CAD 300**. Provide details such as your company name, website, and address.

- If you have a coupon, redeem it at checkout to receive a discount or promotional offer.

### Free Plan Credit

Eligible new accounts receive **CA$150 in credit** automatically at registration. After you pass
enhanced identity verification, ZCP adds another **CA$150**. Both credits share one validity period
of **183 days** from the date you registered. There is no spend requirement, and you don't need to
request either credit. Each account receives the Free Plan credit once.

ZCP suspends billable usage when your credit runs out or the 183 days end. If your first credit runs
out before you verify, pass verification to get the second credit and restore access. The end date
does not change. The Free Plan does not charge your payment method automatically. Paid usage starts
only when you choose a paid plan. ZCP then verifies your card without charging it.

Free Plan credit is separate from your billing option, account credit, and Postpaid billing
threshold.

#### Accounts Opened Before the Free Plan

If you opened your account before the Free Plan launched, you keep your launch promotional credit
terms. You received **CA$100** at sign-up, valid for **30 days**. After you spend **CA$200 on
eligible compute plans**, you can request an additional **CA$200**, valid for **60 days**. Your
total is up to **CA$300**. Request the additional credit from your account email address through our
[contact page](https://zsoftly.ca/contact?source=docs&topic=billing). Include your **account
number** and the reference **"$200 Credit Request"**. The additional credit applies to eligible
Small through XLarge compute plans. Request it by **December 31, 2026**.

### Payment Methods

ZSoftly Public Cloud accepts:

- **Card**: Visa, Mastercard, and American Express, processed securely through **Stripe**.
- **PayPal**: pay from your PayPal balance or a linked account.
- **Bank Transfer / Wire**: for manual payments, contact our
  [Sales team](https://zsoftly.ca/contact?source=docs&topic=billing) and they will arrange the
  transfer and apply the funds to your account as account credit.

Card and PayPal are self-serve in the portal. Bank transfer and wire are arranged with Sales.

### Choose a Payment Plan

#### Prepaid

- Prepaid requires account credit before you provision a new service. Usage reduces your account
  credit, and you cannot create a new service without enough credit.
- To activate Prepaid, add account credit. A minimum **CA$1.00** payment verifies and validates your
  account. ZCP adds that payment to your account credit, so you can spend the full amount.
- Active usage or a renewal can still leave your account credit negative. Your next top-up clears a
  negative balance before adding usable credit.
- Pay with **Stripe** or **PayPal** and click **Proceed** to complete a top-up, or contact
  [Sales](https://zsoftly.ca/contact?source=docs&topic=billing) to pay by bank transfer or wire.
- Choose Prepaid for a quarterly or longer billing cycle.

#### Postpaid

- Postpaid lets you use services first and pay invoices later. It applies to hourly and monthly
  service cycles.
- To activate Postpaid, save a credit card through Stripe. Postpaid accepts only that Stripe-saved
  credit card. PayPal, bank transfers, wires, and manual payments are not accepted for Postpaid.
- Your initial Postpaid billing threshold is **CAD 100** for a personal account and **CAD 300** for
  an organization account. When usage reaches the threshold, ZCP generates an invoice and
  auto-charges your saved card. A new threshold cycle then begins.

Choose Prepaid or Postpaid during signup. After you create your account, it remains in that billing
mode for the life of the account.

![Choosing a payment plan with Prepaid and Postpaid options](../../../../assets/account-signup/payment-plan.webp)

![Stripe checkout for the CA$1.00 Prepaid account-credit top-up](../../../../assets/account-signup/billing-stripe-checkout.webp)

The Postpaid signup step shows the Postpaid option and Stripe as the only payment method. Save your
credit card through Stripe to continue.

<div class="postpaid-signup-screenshot">
  <img
    class="postpaid-signup-screenshot__light"
    src="/assets/account-signup/postpaid-signup-light.webp"
    alt="Postpaid selected during signup, with Stripe as the only payment method and a Save Card button"
    width="1600"
    height="944"
    loading="lazy"
    decoding="async"
  />
  <img
    class="postpaid-signup-screenshot__dark"
    src="/assets/account-signup/postpaid-signup-dark.webp"
    alt="Postpaid selected during signup in dark mode, with Stripe as the only payment method and a Save Card button"
    width="1600"
    height="963"
    loading="lazy"
    decoding="async"
  />
</div>

### Final Steps

- Review the **Terms & Conditions** of the platform carefully.
- Accept the terms to complete the registration process.

- **Prepaid Users**: Your account status will display as active, with the billing option set to
  Prepaid.

- **Postpaid Users**: After verification, your account will display as active with the billing
  option set to Postpaid.

### Starting Resource Limits

New accounts start with 4 vCPUs, 8 GB of memory, 2 instances, and 2 public IP addresses. These
limits stop abuse of promotional credit and fit most first projects. They stay in place until your
first successful payment. To ask for more after that, see
[Set Account Limits](/public-cloud/getting-started/profile-setup#set-account-limits).

### Sign in to the portal

Once your account is active, sign in at
[cloud.zcp.zsoftly.ca/login](https://cloud.zcp.zsoftly.ca/login). Enter your **email** and
**password** (or use **GitHub** or **Google**), pass the verification challenge, and click **Sign
in**.

![ZCP portal sign-in page with email and password fields](../../../../assets/account-signup/portal-login.webp)

#### Reset your password

If you forget your password, click **Forgot Password?** on the sign-in page (or go to
[cloud.zcp.zsoftly.ca/forgot-password](https://cloud.zcp.zsoftly.ca/forgot-password)). Enter your
account email and click **Send Reset Link**. You'll receive reset instructions by email.

![ZCP portal forgot-password page with the email field and Send Reset Link button](../../../../assets/account-signup/portal-forgot-password.webp)

#### Sign out

To end your session, use the account menu and select sign out. The portal confirms you have logged
out, and you can sign back in anytime.

![ZCP portal logout confirmation page](../../../../assets/account-signup/portal-logout.webp)

Setting up your ZSoftly Public Cloud account is a straightforward process. Register, verify your
email, configure billing, and choose a payment plan that best suits your needs. Once completed,
you'll have full access to the ZSoftly Public Cloud dashboard and its features, enabling you to
manage your resources efficiently.
