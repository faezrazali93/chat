package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
)

type Contact struct {
	Phone string  `json:"phone"`
	Lat   float64 `json:"lat"`
	Lng   float64 `json:"lng"`
}

var contacts []Contact

func saveContact(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var contact Contact
	if err := json.NewDecoder(r.Body).Decode(&contact); err != nil {
		http.Error(w, "Invalid JSON", http.StatusBadRequest)
		return
	}

	contacts = append(contacts, contact)
	w.WriteHeader(http.StatusCreated)
	fmt.Fprintf(w, "Contact saved")
}

func getContacts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(contacts)
}

func main() {
	http.HandleFunc("/save", saveContact)
	http.HandleFunc("/contacts", getContacts)
	http.Handle("/static/", http.StripPrefix("/static/", http.FileServer(http.Dir("static"))))

	fmt.Println("Server starting on :8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}