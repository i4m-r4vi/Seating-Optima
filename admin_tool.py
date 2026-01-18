import requests
import json
import sys
from colorama import init, Fore, Style

init(autoreset=True)

BASE_URL = "http://localhost:5000/api/auth"
DEFAULT_SECRET = "mahendra_college"

def print_banner():
    print(Style.BRIGHT + Fore.BLUE + "="*50)
    print(Style.BRIGHT + Fore.CYAN + "      SEATING OPTIMA - ADMIN MANAGEMENT TOOL      ")
    print(Style.BRIGHT + Fore.BLUE + "="*50)

def setup_account():
    print(Fore.YELLOW + "\n[1] Setup New Admin Account")
    name = input("Enter Admin Name: ")
    email = input("Enter Admin Email: ")
    password = input("Enter Password: ")

    payload = {
        "name": name,
        "email": email,
        "password": password
    }

    try:
        response = requests.post(f"{BASE_URL}/register-initial-admin", json=payload)
        try:
            res_data = response.json()
            if response.status_code == 201:
                print(Fore.GREEN + f"✔ Success: {res_data.get('message')}")
            else:
                print(Fore.RED + f"✘ Failed: {res_data.get('message')}")
        except:
            print(Fore.RED + f"✘ Server Error: {response.status_code} - {response.text[:100]}")
    except Exception as e:
        print(Fore.RED + f"✘ Connection Error: {str(e)}")

def change_password():
    print(Fore.YELLOW + "\n[2] Reset/Change Admin Password")
    email = input("Enter User Email: ")
    new_password = input("Enter New Password: ")
    secret_key = input("Enter Master Secret Key (Required): ")

    payload = {
        "email": email,
        "newPassword": new_password,
        "secretKey": secret_key
    }

    try:
        response = requests.post(f"{BASE_URL}/reset-password", json=payload)
        try:
            res_data = response.json()
            if response.status_code == 200:
                print(Fore.GREEN + f"✔ Success: {res_data.get('message')}")
            else:
                print(Fore.RED + f"✘ Failed: {res_data.get('message')}")
        except:
            print(Fore.RED + f"✘ Server Error: {response.status_code} - {response.text[:100]}")
    except Exception as e:
        print(Fore.RED + f"✘ Connection Error: {str(e)}")

def main():
    while True:
        print_banner()
        print("1. Setup New Admin Account")
        print("2. Change/Reset Administrator Password")
        print("3. Exit")
        
        choice = input(Fore.WHITE + "\nSelect an option (1-3): ")

        if choice == "1":
            setup_account()
        elif choice == "2":
            change_password()
        elif choice == "3":
            print(Fore.CYAN + "Goodbye!")
            sys.exit()
        else:
            print(Fore.RED + "Invalid choice, try again.")
        
        input(Fore.WHITE + "\nPress Enter to return to menu...")

if __name__ == "__main__":
    main()
