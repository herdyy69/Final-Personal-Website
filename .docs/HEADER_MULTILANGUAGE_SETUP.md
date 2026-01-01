# Setup Multi-Language Header Menu

## Overview

Header menu sekarang mendukung multi-language dengan localization. Menu text akan berubah sesuai dengan bahasa yang dipilih user.

## 🎯 Fitur yang Sudah Diimplementasikan

### 1. **Localized Header & Footer**

- Header dan Footer sekarang menggunakan komponen localized
- Menu text akan berubah sesuai dengan locale yang dipilih
- Language switcher di header untuk switch bahasa

### 2. **Admin Panel Setup**

- Buka admin panel: `http://localhost:3000/admin`
- Pergi ke **Globals** → **Header**
- Edit navigation items dengan mengisi label dalam 2 bahasa

## 📝 Cara Mengatur Menu Multi-Language

### **Step 1: Buka Admin Panel**

1. Buka `http://localhost:3000/admin`
2. Login dengan credentials Anda

### **Step 2: Edit Header Navigation**

1. Klik **Globals** di sidebar
2. Klik **Header**
3. Edit **Navigation Items**

### **Step 3: Tambah Menu Items**

Untuk setiap menu item:

1. **Klik "Add Navigation Item"**
2. **Pilih Link Type:**
   - **Custom URL** - untuk link eksternal atau halaman statis
   - **Reference** - untuk link ke Posts

3. **Isi Label dalam 2 Bahasa:**
   - **English**: "Home", "About", "Contact", "Posts"
   - **Chinese Traditional**: "首頁", "關於我們", "聯絡我們", "文章"

4. **Isi URL atau Reference:**
   - Custom: `/`, `/about`, `/contact`, `/posts`
   - Reference: Pilih post yang ingin di-link

### **Step 4: Contoh Setup Menu**

#### **Menu Item 1: Home**

- Type: Custom URL
- Label (EN): "Home"
- Label (ZH-TW): "首頁"
- URL: `/`

#### **Menu Item 2: About**

- Type: Custom URL
- Label (EN): "About"
- Label (ZH-TW): "關於我們"
- URL: `/about`

#### **Menu Item 3: Contact**

- Type: Custom URL
- Label (EN): "Contact"
- Label (ZH-TW): "聯絡我們"
- URL: `/contact`

#### **Menu Item 4: Posts**

- Type: Custom URL
- Label (EN): "Posts"
- Label (ZH-TW): "文章"
- URL: `/posts`

### **Step 5: Edit Footer Navigation**

1. Klik **Globals** → **Footer**
2. Edit navigation items dengan cara yang sama
3. Footer biasanya berisi link ke admin, source code, dll

## 🔄 Cara Kerja Multi-Language

### **Frontend Behavior:**

1. **Default Language**: English (en)
2. **Language Switcher**: Di header, user bisa switch antara EN dan 中文
3. **Auto Reload**: Ketika bahasa diubah, halaman akan reload untuk fetch konten localized
4. **Menu Text**: Otomatis berubah sesuai bahasa yang dipilih

### **Admin Panel:**

1. **Language Toggle**: Di admin panel, ada dropdown untuk switch bahasa
2. **Edit Content**: Bisa edit label dalam 2 bahasa terpisah
3. **Preview**: Bisa preview hasil dalam bahasa yang berbeda

## 🎨 Customization

### **Tambah Bahasa Lain:**

1. Update `payload.config.ts` untuk tambah locale baru
2. Update `LanguageSwitcher` component
3. Update `LanguageProvider` untuk support locale baru

### **Custom Menu Styling:**

- Edit `src/Header/Nav/index.tsx` untuk styling menu
- Edit `src/components/LanguageSwitcher/index.tsx` untuk styling language switcher

## 🧪 Testing

### **Test Multi-Language Menu:**

1. Buka `http://localhost:3000`
2. Klik language switcher di header
3. Pastikan menu text berubah sesuai bahasa
4. Test semua link menu berfungsi

### **Test Admin Panel:**

1. Buka `http://localhost:3000/admin`
2. Edit Header navigation
3. Switch bahasa di admin panel
4. Pastikan label berubah sesuai bahasa

## 📋 Checklist Setup

- [ ] Buka admin panel
- [ ] Edit Header navigation items
- [ ] Isi label dalam 2 bahasa (EN & ZH-TW)
- [ ] Set URL atau reference untuk setiap menu
- [ ] Edit Footer navigation (optional)
- [ ] Test language switcher di frontend
- [ ] Test menu links berfungsi
- [ ] Test admin panel language toggle

## 🚀 Hasil Akhir

Setelah setup selesai:

- **Header menu** akan menampilkan text dalam bahasa yang dipilih user
- **Language switcher** memungkinkan user switch bahasa
- **Admin panel** memungkinkan edit menu dalam multiple languages
- **Footer** juga mendukung multi-language (jika di-setup)

Menu sekarang fully localized dan responsive! 🎉
