# 👗 Digital Wardrobe & Outfit Suggestor

A creative **Lifestyle** C++ console application that manages your clothing inventory and suggests outfits based on the current weather temperature.

> *"It's an inventory system for clothes that uses logic to suggest what to wear based on temperature inputs."*

---

## 🚀 How to Compile & Run

```bash
# Compile
g++ -std=c++17 -o DigitalWardrobe.exe main.cpp

# Run
./DigitalWardrobe.exe
```

---

## ✨ Features

| Feature | Description |
|---|---|
| ➕ **Add Clothing** | Add items (T-Shirt, Shirt, Sweater, Jacket, Hoodie, Jeans, Shorts) with name, color, and season |
| 👁️ **View Wardrobe** | Browse all clothes organized by season with emoji icons |
| 🎯 **Outfit Suggestion** | Enter the current temperature and get a smart outfit recommendation |
| ❌ **Remove Clothing** | Remove items you no longer need |
| 💾 **Persistent Storage** | Your wardrobe auto-loads from file on startup and saves before exit |

---

## 🧠 C++ Concepts Demonstrated

### 1. Virtual Functions & Polymorphism (Inheritance)

```
              ┌──────────────┐
              │   Clothing   │  ← Abstract Base Class
              │ (virtual)    │
              └──────┬───────┘
         ┌───────┬───┴────┬──────────┐
         ▼       ▼        ▼          ▼
     ┌───────┐┌──────┐┌────────┐┌────────┐
     │TShirt ││Shirt ││Jacket  ││ Jeans  │ ...
     │≥22°C  ││12-30°││ <15°C  ││ <28°C  │
     └───────┘└──────┘└────────┘└────────┘
```

- **Base class `Clothing`** has a **pure virtual function** `isAppropriate(int temperature)`
- Each derived class (TShirt, Jacket, Jeans, etc.) **overrides** this function with its own temperature logic
- The outfit suggestion engine calls `item->isAppropriate(temp)` — the correct version runs automatically via **runtime polymorphism**

### 2. STL `unordered_map` with `vector`

```cpp
unordered_map<string, vector<Clothing*>> clothesBySeason;
```

- **Key** = Season name (`"Summer"`, `"Winter"`, `"All"`, etc.)
- **Value** = `vector<Clothing*>` — a list of clothing items for that season
- Provides **O(1) average-time** lookup of clothes by season

### 3. File Handling (`fstream`)

```
wardrobe.dat
─────────────────────────────────────
# Digital Wardrobe Save File
# Format: Category|Name|Color|Type|Season
TShirt|Blue Cotton Tee|Blue|top|Summer
Jacket|Black Parka|Black|outerwear|Winter
Jeans|Classic Blue|Blue|bottom|All
```

- **`ofstream`** writes each clothing item as a pipe-delimited line
- **`ifstream`** reads the file on startup and reconstructs the correct derived class objects
- Data persists between program runs

---

## 📋 Clothing Types & Temperature Ranges

| Type | Category | Temperature Range | Icon |
|------|----------|------------------|------|
| T-Shirt | Top | ≥ 22°C | 👕 |
| Shirt | Top | 12°C – 30°C | 👔 |
| Sweater | Top | 5°C – 20°C | 🧶 |
| Jacket | Outerwear | < 15°C | 🧥 |
| Hoodie | Outerwear | 8°C – 22°C | 🏷️ |
| Jeans | Bottom | < 28°C | 👖 |
| Shorts | Bottom | ≥ 25°C | 🩳 |

---

## 📁 Project Structure

```
DigitalWardrobe/
├── main.cpp              ← Complete source code
├── DigitalWardrobe.exe   ← Compiled executable
├── wardrobe.dat          ← Auto-generated save file (after first save)
└── README.md             ← This file
```

---

## 🎓 Author

**PP Mahak** — April 2026
