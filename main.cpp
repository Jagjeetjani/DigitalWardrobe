// ======================================================================
//                 DIGITAL WARDROBE & OUTFIT SUGGESTOR
//
//  A lifestyle application that manages your clothing inventory and
//  suggests outfits based on current weather temperature.
//
//  C++ Concepts Demonstrated:
//    1. Virtual Functions & Inheritance (Polymorphism)
//    2. STL unordered_map with vector (Data Organization)
//    3. File Handling (Persistent Storage)
//
//  Author : PP Mahak
//  Date   : April 2026
// ======================================================================

#include <iostream>
#include <string>
#include <vector>
#include <unordered_map>
#include <fstream>
#include <sstream>
#include <algorithm>
#include <ctime>
#include <cstdlib>
#include <iomanip>
#include <limits>

using namespace std;

// ======================================================================
// UTILITY: Simple console formatting (ASCII-safe, works on all terminals)
// ======================================================================
void printLine(char ch = '-', int width = 56) {
    for (int i = 0; i < width; i++) cout << ch;
    cout << endl;
}

void printHeader(const string& title) {
    cout << endl;
    printLine('=');
    cout << "  " << title << endl;
    printLine('=');
}

void printSuccess(const string& msg) {
    cout << "  [OK] " << msg << endl;
}

void printError(const string& msg) {
    cout << "  [!!] " << msg << endl;
}

void printInfo(const string& msg) {
    cout << "  [>>] " << msg << endl;
}

void clearInput() {
    cin.clear();
    cin.ignore(numeric_limits<streamsize>::max(), '\n');
}

// ======================================================================
// BASE CLASS: Clothing
//
// This is the abstract base class for all clothing items.
// It uses a VIRTUAL FUNCTION `isAppropriate(int temperature)` which is
// overridden by each derived class to implement different temperature logic.
//
// CONCEPT: Polymorphism via Virtual Functions
// ======================================================================
class Clothing {
protected:
    string name;        // e.g., "Blue Cotton Tee"
    string color;       // e.g., "Blue"
    string type;        // "top", "bottom", "outerwear"
    string season;      // "Summer", "Winter", "Spring", "Autumn", "All"

public:
    // Constructor
    Clothing(string n, string c, string t, string s)
        : name(n), color(c), type(t), season(s) {}

    // Virtual destructor (important for proper cleanup with polymorphism)
    virtual ~Clothing() {}

    // ------------------------------------------------------------------
    // PURE VIRTUAL FUNCTION: isAppropriate(int temperature)
    //
    // Each clothing type overrides this to define its own temperature logic.
    // For example:
    //   - A TShirt is appropriate when temperature >= 22 C
    //   - A Jacket is appropriate when temperature < 15 C
    //
    // This demonstrates RUNTIME POLYMORPHISM.
    // ------------------------------------------------------------------
    virtual bool isAppropriate(int temperature) = 0;

    // Virtual function to get the clothing category name
    virtual string getCategory() const = 0;

    // Virtual function to display clothing info
    virtual void display() const {
        cout << name
             << " | Color: " << color
             << " | Season: " << season;
    }

    // Virtual tag for display
    virtual string getTag() const = 0;

    // -- Getters --
    string getName() const   { return name; }
    string getColor() const  { return color; }
    string getType() const   { return type; }
    string getSeason() const { return season; }

    // ------------------------------------------------------------------
    // FILE HANDLING: Serialize to string for saving
    //
    // Format: Category|Name|Color|Type|Season
    // This string is written to the wardrobe file, one line per item.
    // ------------------------------------------------------------------
    virtual string serialize() const {
        return getCategory() + "|" + name + "|" + color + "|" + type + "|" + season;
    }
};


// ======================================================================
// DERIVED CLASS: TShirt (inherits from Clothing)
//
// Appropriate for WARM weather (temperature >= 22 C)
// Type: "top"
// ======================================================================
class TShirt : public Clothing {
public:
    TShirt(string n, string c, string s)
        : Clothing(n, c, "top", s) {}

    // Override: T-Shirts are good for warm weather
    bool isAppropriate(int temperature) override {
        return temperature >= 22;
    }

    string getCategory() const override { return "TShirt"; }
    string getTag() const override { return "T-Shirt"; }

    void display() const override {
        cout << "  [T-SHIRT]   ";
        Clothing::display();
        cout << "  (Best for: >=22 C)" << endl;
    }
};


// ======================================================================
// DERIVED CLASS: Shirt (inherits from Clothing)
//
// Appropriate for MODERATE weather (temperature 12 C - 30 C)
// Type: "top"
// ======================================================================
class Shirt : public Clothing {
public:
    Shirt(string n, string c, string s)
        : Clothing(n, c, "top", s) {}

    // Override: Shirts work in a wider temperature range
    bool isAppropriate(int temperature) override {
        return temperature >= 12 && temperature <= 30;
    }

    string getCategory() const override { return "Shirt"; }
    string getTag() const override { return "Shirt"; }

    void display() const override {
        cout << "  [SHIRT]     ";
        Clothing::display();
        cout << "  (Best for: 12-30 C)" << endl;
    }
};


// ======================================================================
// DERIVED CLASS: Sweater (inherits from Clothing)
//
// Appropriate for COOL weather (temperature 5 C - 20 C)
// Type: "top"
// ======================================================================
class Sweater : public Clothing {
public:
    Sweater(string n, string c, string s)
        : Clothing(n, c, "top", s) {}

    // Override: Sweaters are for cool/cold weather
    bool isAppropriate(int temperature) override {
        return temperature >= 5 && temperature <= 20;
    }

    string getCategory() const override { return "Sweater"; }
    string getTag() const override { return "Sweater"; }

    void display() const override {
        cout << "  [SWEATER]   ";
        Clothing::display();
        cout << "  (Best for: 5-20 C)" << endl;
    }
};


// ======================================================================
// DERIVED CLASS: Jacket (inherits from Clothing)
//
// Appropriate for COLD weather (temperature < 15 C)
// Type: "outerwear"
// ======================================================================
class Jacket : public Clothing {
public:
    Jacket(string n, string c, string s)
        : Clothing(n, c, "outerwear", s) {}

    // Override: Jackets are needed when it's cold
    bool isAppropriate(int temperature) override {
        return temperature < 15;
    }

    string getCategory() const override { return "Jacket"; }
    string getTag() const override { return "Jacket"; }

    void display() const override {
        cout << "  [JACKET]    ";
        Clothing::display();
        cout << "  (Best for: <15 C)" << endl;
    }
};


// ======================================================================
// DERIVED CLASS: Hoodie (inherits from Clothing)
//
// Appropriate for COOL weather (temperature 8 C - 22 C)
// Type: "outerwear"
// ======================================================================
class Hoodie : public Clothing {
public:
    Hoodie(string n, string c, string s)
        : Clothing(n, c, "outerwear", s) {}

    // Override: Hoodies work in cool, not-too-cold weather
    bool isAppropriate(int temperature) override {
        return temperature >= 8 && temperature <= 22;
    }

    string getCategory() const override { return "Hoodie"; }
    string getTag() const override { return "Hoodie"; }

    void display() const override {
        cout << "  [HOODIE]    ";
        Clothing::display();
        cout << "  (Best for: 8-22 C)" << endl;
    }
};


// ======================================================================
// DERIVED CLASS: Jeans (inherits from Clothing)
//
// Appropriate for MODERATE/COOL weather (temperature < 28 C)
// Type: "bottom"
// ======================================================================
class Jeans : public Clothing {
public:
    Jeans(string n, string c, string s)
        : Clothing(n, c, "bottom", s) {}

    // Override: Jeans work unless it's very hot
    bool isAppropriate(int temperature) override {
        return temperature < 28;
    }

    string getCategory() const override { return "Jeans"; }
    string getTag() const override { return "Jeans"; }

    void display() const override {
        cout << "  [JEANS]     ";
        Clothing::display();
        cout << "  (Best for: <28 C)" << endl;
    }
};


// ======================================================================
// DERIVED CLASS: Shorts (inherits from Clothing)
//
// Appropriate for HOT weather (temperature >= 25 C)
// Type: "bottom"
// ======================================================================
class Shorts : public Clothing {
public:
    Shorts(string n, string c, string s)
        : Clothing(n, c, "bottom", s) {}

    // Override: Shorts are for hot weather only
    bool isAppropriate(int temperature) override {
        return temperature >= 25;
    }

    string getCategory() const override { return "Shorts"; }
    string getTag() const override { return "Shorts"; }

    void display() const override {
        cout << "  [SHORTS]    ";
        Clothing::display();
        cout << "  (Best for: >=25 C)" << endl;
    }
};


// ======================================================================
// WARDROBE CLASS: The main inventory manager
//
// CONCEPT: STL unordered_map<string, vector<Clothing*>>
//
// The wardrobe uses an unordered_map where:
//   - KEY   = Season name (e.g., "Summer", "Winter")
//   - VALUE = vector of Clothing pointers belonging to that season
//
// This allows O(1) average lookup of clothes by season, and each season
// can hold any number of clothing items in its vector.
// ======================================================================
class Wardrobe {
private:
    // ------------------------------------------------------------------
    // STL unordered_map: Maps Season (string) -> vector<Clothing*>
    //
    // Example state:
    //   "Summer"  -> [ TShirt("Blue Tee"), Shorts("Khaki Shorts") ]
    //   "Winter"  -> [ Jacket("Black Parka"), Jeans("Dark Jeans") ]
    //   "All"     -> [ Jeans("Classic Blue"), Shirt("White Formal") ]
    //
    // This demonstrates the use of STL containers with custom objects.
    // ------------------------------------------------------------------
    unordered_map<string, vector<Clothing*>> clothesBySeason;

    // Master list of all clothing items (for memory management)
    vector<Clothing*> allClothes;

    // File path for persistent storage
    string saveFilePath;

public:
    Wardrobe(string filePath = "wardrobe.dat")
        : saveFilePath(filePath) {}

    // Destructor: Free all dynamically allocated clothing objects
    ~Wardrobe() {
        for (Clothing* item : allClothes) {
            delete item;
        }
        allClothes.clear();
        clothesBySeason.clear();
    }

    // ------------------------------------------------------------------
    // Add a clothing item to the wardrobe
    // Inserts into both the master list and the season-indexed map
    // ------------------------------------------------------------------
    void addClothing(Clothing* item) {
        allClothes.push_back(item);
        clothesBySeason[item->getSeason()].push_back(item);
    }

    // ------------------------------------------------------------------
    // Remove a clothing item by index (from master list)
    // ------------------------------------------------------------------
    bool removeClothing(int index) {
        if (index < 0 || index >= (int)allClothes.size()) return false;

        Clothing* item = allClothes[index];
        string season = item->getSeason();

        // Remove from season map
        vector<Clothing*>& seasonVec = clothesBySeason[season];
        seasonVec.erase(
            remove(seasonVec.begin(), seasonVec.end(), item),
            seasonVec.end()
        );

        // Remove from master list
        allClothes.erase(allClothes.begin() + index);

        // Free memory
        delete item;
        return true;
    }

    // ------------------------------------------------------------------
    // Display the entire wardrobe, organized by season
    //
    // Iterates over the unordered_map and prints each season's clothes.
    // This shows how unordered_map organizes data by key.
    // ------------------------------------------------------------------
    void displayAll() const {
        if (allClothes.empty()) {
            printInfo("Your wardrobe is empty! Add some clothes first.");
            return;
        }

        cout << endl;
        printLine('=');
        cout << "              YOUR DIGITAL WARDROBE" << endl;
        printLine('=');

        cout << "  Total items: " << allClothes.size()
             << " | Seasons: " << clothesBySeason.size() << endl;
        cout << endl;

        // Iterate over the unordered_map (Key: season, Value: vector of clothes)
        for (const auto& pair : clothesBySeason) {
            string seasonLabel = pair.first;
            const vector<Clothing*>& items = pair.second;

            if (items.empty()) continue;

            cout << "  --- " << seasonLabel
                 << " (" << items.size() << " items) ---" << endl;

            for (const Clothing* item : items) {
                item->display();
            }
            cout << endl;
        }
    }

    // ------------------------------------------------------------------
    // Display with index numbers (for removal feature)
    // ------------------------------------------------------------------
    void displayWithIndex() const {
        if (allClothes.empty()) {
            printInfo("Your wardrobe is empty!");
            return;
        }

        cout << endl;
        cout << "  All Wardrobe Items:" << endl;
        printLine('-', 50);

        for (int i = 0; i < (int)allClothes.size(); i++) {
            cout << "  [" << i + 1 << "] ";
            allClothes[i]->display();
        }
    }

    // ------------------------------------------------------------------
    // OUTFIT SUGGESTION ENGINE
    //
    // Given a temperature, this function:
    //   1. Iterates over ALL clothing items
    //   2. Calls the VIRTUAL function isAppropriate(temperature) on each
    //   3. Separates appropriate items into tops, bottoms, and outerwear
    //   4. Randomly picks one from each category to form an outfit
    //
    // This is where POLYMORPHISM shines - the same function call
    // `item->isAppropriate(temp)` behaves differently for each type:
    //   - TShirt returns true for temp >= 22
    //   - Jacket returns true for temp < 15
    //   - etc.
    // ------------------------------------------------------------------
    void suggestOutfit(int temperature) const {
        if (allClothes.empty()) {
            printError("Your wardrobe is empty! Add clothes first.");
            return;
        }

        vector<Clothing*> appropriateTops;
        vector<Clothing*> appropriateBottoms;
        vector<Clothing*> appropriateOuterwear;

        // -- Call virtual isAppropriate() on each item (Polymorphism) --
        for (Clothing* item : allClothes) {
            // Virtual function call - resolves at runtime based on actual type
            if (item->isAppropriate(temperature)) {
                if (item->getType() == "top") {
                    appropriateTops.push_back(item);
                } else if (item->getType() == "bottom") {
                    appropriateBottoms.push_back(item);
                } else if (item->getType() == "outerwear") {
                    appropriateOuterwear.push_back(item);
                }
            }
        }

        // -- Display the weather context --
        cout << endl;
        printLine('=');
        cout << "              OUTFIT SUGGESTION" << endl;
        printLine('=');

        // Temperature indicator
        string weatherDesc;
        if (temperature >= 35)      weatherDesc = "Scorching Hot";
        else if (temperature >= 28) weatherDesc = "Hot";
        else if (temperature >= 22) weatherDesc = "Warm & Pleasant";
        else if (temperature >= 15) weatherDesc = "Cool";
        else if (temperature >= 5)  weatherDesc = "Cold";
        else                        weatherDesc = "Freezing";

        cout << endl;
        cout << "  Temperature: " << temperature << " C"
             << " -- " << weatherDesc << endl;
        cout << endl;
        printLine('-', 50);

        // -- Pick random items for the outfit --
        srand((unsigned)time(0));
        bool hasOutfit = false;

        // Select a Top
        if (!appropriateTops.empty()) {
            int idx = rand() % appropriateTops.size();
            cout << "  TOP:" << endl;
            appropriateTops[idx]->display();
            hasOutfit = true;
        }

        // Select a Bottom
        if (!appropriateBottoms.empty()) {
            int idx = rand() % appropriateBottoms.size();
            cout << "  BOTTOM:" << endl;
            appropriateBottoms[idx]->display();
            hasOutfit = true;
        }

        // Select Outerwear (only if cold enough)
        if (!appropriateOuterwear.empty()) {
            int idx = rand() % appropriateOuterwear.size();
            cout << "  OUTERWEAR:" << endl;
            appropriateOuterwear[idx]->display();
            hasOutfit = true;
        }

        if (!hasOutfit) {
            cout << endl;
            printError("No appropriate clothes found for this temperature!");
            printInfo("Try adding more clothes to your wardrobe.");
        } else {
            cout << endl;
            printLine('-', 50);
            cout << "  * You're all set! Stay stylish! *" << endl;
        }

        // -- Show alternatives count --
        cout << endl;
        cout << "  Matching items: "
             << appropriateTops.size() << " tops, "
             << appropriateBottoms.size() << " bottoms, "
             << appropriateOuterwear.size() << " outerwear" << endl;
    }

    // ==================================================================
    // FILE HANDLING: Save wardrobe to file
    //
    // Writes each clothing item as a pipe-delimited line:
    //   Category|Name|Color|Type|Season
    //
    // Example file content:
    //   TShirt|Blue Cotton Tee|Blue|top|Summer
    //   Jacket|Black Parka|Black|outerwear|Winter
    //   Jeans|Classic Blue|Blue|bottom|All
    //
    // CONCEPT: ofstream for writing to files
    // ==================================================================
    bool saveToFile() const {
        ofstream outFile(saveFilePath);

        if (!outFile.is_open()) {
            printError("Could not open file for saving: " + saveFilePath);
            return false;
        }

        // Write header comment
        outFile << "# Digital Wardrobe Save File" << endl;
        outFile << "# Format: Category|Name|Color|Type|Season" << endl;
        outFile << "# Items: " << allClothes.size() << endl;

        // Serialize each clothing item
        for (const Clothing* item : allClothes) {
            outFile << item->serialize() << endl;
        }

        outFile.close();
        return true;
    }

    // ==================================================================
    // FILE HANDLING: Load wardrobe from file
    //
    // Reads each line, parses the pipe-delimited fields, and creates
    // the appropriate derived class object using the Category field.
    //
    // CONCEPT: ifstream for reading from files + string parsing
    // ==================================================================
    bool loadFromFile() {
        ifstream inFile(saveFilePath);

        if (!inFile.is_open()) {
            // File doesn't exist yet -- that's OK for first run
            return false;
        }

        string line;
        int loadedCount = 0;

        while (getline(inFile, line)) {
            // Skip comments and empty lines
            if (line.empty() || line[0] == '#') continue;

            // Parse pipe-delimited fields
            stringstream ss(line);
            string category, name, color, type, season;

            getline(ss, category, '|');
            getline(ss, name, '|');
            getline(ss, color, '|');
            getline(ss, type, '|');
            getline(ss, season, '|');

            // Create the correct derived class based on category
            Clothing* item = nullptr;

            if (category == "TShirt")       item = new TShirt(name, color, season);
            else if (category == "Shirt")   item = new Shirt(name, color, season);
            else if (category == "Sweater") item = new Sweater(name, color, season);
            else if (category == "Jacket")  item = new Jacket(name, color, season);
            else if (category == "Hoodie")  item = new Hoodie(name, color, season);
            else if (category == "Jeans")   item = new Jeans(name, color, season);
            else if (category == "Shorts")  item = new Shorts(name, color, season);

            if (item) {
                addClothing(item);
                loadedCount++;
            }
        }

        inFile.close();

        if (loadedCount > 0) {
            printSuccess("Loaded " + to_string(loadedCount) + " items from wardrobe file.");
        }

        return loadedCount > 0;
    }

    // -- Getter --
    int getCount() const { return (int)allClothes.size(); }
};


// ======================================================================
// INTERACTIVE MENU: Add a new clothing item
// ======================================================================
void addClothingMenu(Wardrobe& wardrobe) {
    printHeader("ADD NEW CLOTHING");

    // -- Select Clothing Type --
    cout << endl;
    cout << "  Select clothing type:" << endl;
    cout << "  +-------------------------------------+" << endl;
    cout << "  |  1. T-Shirt   (Top)                 |" << endl;
    cout << "  |  2. Shirt     (Top)                 |" << endl;
    cout << "  |  3. Sweater   (Top)                 |" << endl;
    cout << "  |  4. Jacket    (Outerwear)           |" << endl;
    cout << "  |  5. Hoodie    (Outerwear)           |" << endl;
    cout << "  |  6. Jeans     (Bottom)              |" << endl;
    cout << "  |  7. Shorts    (Bottom)              |" << endl;
    cout << "  +-------------------------------------+" << endl;
    cout << endl;

    int typeChoice;
    cout << "  Enter choice (1-7): ";
    cin >> typeChoice;

    if (typeChoice < 1 || typeChoice > 7) {
        printError("Invalid choice!");
        clearInput();
        return;
    }
    clearInput();

    // -- Enter Name --
    string name;
    cout << "  Enter clothing name (e.g., 'Blue Cotton Tee'): ";
    getline(cin, name);
    if (name.empty()) {
        printError("Name cannot be empty!");
        return;
    }

    // -- Enter Color --
    string color;
    cout << "  Enter color (e.g., 'Blue', 'Black', 'Red'): ";
    getline(cin, color);
    if (color.empty()) {
        printError("Color cannot be empty!");
        return;
    }

    // -- Select Season --
    cout << endl;
    cout << "  Select season:" << endl;
    cout << "    1. Summer" << endl;
    cout << "    2. Winter" << endl;
    cout << "    3. Spring" << endl;
    cout << "    4. Autumn" << endl;
    cout << "    5. All Seasons" << endl;
    cout << endl;

    int seasonChoice;
    cout << "  Enter choice (1-5): ";
    cin >> seasonChoice;
    clearInput();

    string season;
    switch (seasonChoice) {
        case 1: season = "Summer"; break;
        case 2: season = "Winter"; break;
        case 3: season = "Spring"; break;
        case 4: season = "Autumn"; break;
        case 5: season = "All";    break;
        default:
            printError("Invalid season choice!");
            return;
    }

    // -- Create the clothing object (correct derived class) --
    Clothing* newItem = nullptr;

    switch (typeChoice) {
        case 1: newItem = new TShirt(name, color, season);  break;
        case 2: newItem = new Shirt(name, color, season);   break;
        case 3: newItem = new Sweater(name, color, season); break;
        case 4: newItem = new Jacket(name, color, season);  break;
        case 5: newItem = new Hoodie(name, color, season);  break;
        case 6: newItem = new Jeans(name, color, season);   break;
        case 7: newItem = new Shorts(name, color, season);  break;
    }

    if (newItem) {
        wardrobe.addClothing(newItem);
        cout << endl;
        printSuccess("Added to your wardrobe!");
        newItem->display();
        cout << endl;
    }
}


// ======================================================================
// INTERACTIVE MENU: Remove a clothing item
// ======================================================================
void removeClothingMenu(Wardrobe& wardrobe) {
    printHeader("REMOVE CLOTHING");

    wardrobe.displayWithIndex();

    if (wardrobe.getCount() == 0) return;

    cout << endl;
    int idx;
    cout << "  Enter item number to remove (0 to cancel): ";
    cin >> idx;
    clearInput();

    if (idx == 0) {
        printInfo("Cancelled.");
        return;
    }

    if (wardrobe.removeClothing(idx - 1)) {
        printSuccess("Item removed successfully!");
    } else {
        printError("Invalid item number!");
    }
}


// ======================================================================
// INTERACTIVE MENU: Get outfit suggestion
// ======================================================================
void outfitSuggestionMenu(Wardrobe& wardrobe) {
    printHeader("GET OUTFIT SUGGESTION");

    int temperature;
    cout << endl;
    cout << "  What's the current temperature outside?" << endl;
    cout << "  Enter temperature in C (e.g., 25): ";
    cin >> temperature;
    clearInput();

    if (temperature < -50 || temperature > 60) {
        printError("That temperature seems unrealistic! Enter between -50 and 60.");
        return;
    }

    // Pass temperature to the suggestion engine
    // The engine uses VIRTUAL FUNCTIONS (polymorphism) to check each item
    wardrobe.suggestOutfit(temperature);
}


// ======================================================================
// MAIN FUNCTION: Application entry point with the main menu loop
// ======================================================================
int main() {

    // Create the wardrobe (with file path for persistence)
    Wardrobe wardrobe("wardrobe.dat");

    // -- FILE HANDLING: Load saved wardrobe on startup --
    cout << "  Loading saved wardrobe..." << endl;
    wardrobe.loadFromFile();

    // ==================================================================
    // MAIN MENU LOOP
    // ==================================================================
    bool running = true;

    while (running) {
        // -- Display Main Menu --
        cout << endl;
        cout << "  +----------------------------------------------+" << endl;
        cout << "  |     DIGITAL WARDROBE & OUTFIT SUGGESTOR      |" << endl;
        cout << "  +----------------------------------------------+" << endl;
        cout << "  |                                              |" << endl;
        cout << "  |   1.  Add Clothing                           |" << endl;
        cout << "  |   2.  View Wardrobe                          |" << endl;
        cout << "  |   3.  Get Outfit Suggestion                  |" << endl;
        cout << "  |   4.  Remove Clothing                        |" << endl;
        cout << "  |   5.  Save Wardrobe                          |" << endl;
        cout << "  |   6.  Save & Exit                            |" << endl;
        cout << "  |                                              |" << endl;
        cout << "  +----------------------------------------------+" << endl;

        cout << "  [" << wardrobe.getCount() << " items in wardrobe]" << endl;
        cout << endl;
        cout << "  Enter your choice (1-6): ";

        int choice;
        cin >> choice;

        switch (choice) {
            case 1:
                addClothingMenu(wardrobe);
                break;

            case 2:
                wardrobe.displayAll();
                break;

            case 3:
                outfitSuggestionMenu(wardrobe);
                break;

            case 4:
                removeClothingMenu(wardrobe);
                break;

            case 5:
                if (wardrobe.saveToFile()) {
                    printSuccess("Wardrobe saved successfully to file!");
                }
                break;

            case 6:
                // Save before exiting
                if (wardrobe.saveToFile()) {
                    printSuccess("Wardrobe saved. Goodbye!");
                }
                running = false;
                break;

            default:
                clearInput();
                printError("Invalid choice! Please enter 1-6.");
                break;
        }
    }

    cout << endl;
    cout << "  ================================================" << endl;
    cout << "    Thank you for using Digital Wardrobe!" << endl;
    cout << "  ================================================" << endl;
    cout << endl;

    return 0;
}
