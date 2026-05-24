# from django.shortcuts import render
#
# # Create your views here.
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .models import Department,Employee


def get_departments(request):
    departments = Department.objects.all()

    department_list = []

    for department in departments:
        department_list.append({
            "id": department.id,
            "name": department.name
        })

    return JsonResponse(department_list, safe=False)


def get_employees(request):
    employees = Employee.objects.all()

    employee_list = []

    for employee in employees:
        employee_list.append({
            "id": employee.id,
            "name": employee.name,
            "email": employee.email,
            "salary": employee.salary,
            "joining_date": employee.joining_date,
            "department": employee.department.name
        })

    return JsonResponse(employee_list, safe=False)


@csrf_exempt
def add_employee(request):

    if request.method == "POST":

        try:
            data = json.loads(request.body)

            department = Department.objects.get(
                id=data["department_id"]
            )

            employee = Employee.objects.create(
                name=data["name"],
                email=data["email"],
                salary=data["salary"],
                joining_date=data["joining_date"],
                department=department
            )

            return JsonResponse({
                "message": "Employee added successfully",
                "id": employee.id
            }, status=201)

        except Exception:
            return JsonResponse({
                "error": "Something went wrong"
            }, status=400)

    return JsonResponse({
        "error": "Only POST method allowed"
    }, status=400)



@csrf_exempt
def update_employee(request, id):

    if request.method == "PUT":

        try:
            employee = Employee.objects.get(id=id)

            data = json.loads(request.body)

            employee.name = data["name"]
            employee.email = data["email"]
            employee.salary = data["salary"]
            employee.joining_date = data["joining_date"]

            department = Department.objects.get(
                id=data["department_id"]
            )

            employee.department = department

            employee.save()

            return JsonResponse({
                "message": "Employee updated successfully"
            }, status=200)

        except Exception:
            return JsonResponse({
                "error": "Employee not found"
            }, status=404)

    return JsonResponse({
        "error": "Only PUT method allowed"
    }, status=400)


@csrf_exempt
def delete_employee(request, id):

    if request.method == "DELETE":

        try:
            employee = Employee.objects.get(id=id)

            employee.delete()

            return JsonResponse({
                "message": "Employee deleted successfully"
            }, status=200)

        except Exception:
            return JsonResponse({
                "error": "Employee not found"
            }, status=404)

    return JsonResponse({
        "error": "Only DELETE method allowed"
    }, status=400)
