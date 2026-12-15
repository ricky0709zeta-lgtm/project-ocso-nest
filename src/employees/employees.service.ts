import { Injectable } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';
import e from 'express';
import { Employee } from './entities/employee.entity.js';

@Injectable()
export class EmployeesService {
  private employees: CreateEmployeeDto[]  = [
  {
    id: 1,
    name: "Pedro",
    lastName: "Juárez",
    phone: "4444444444"
  },
  {
    id: 2,
    name: "Richi",
    lastName: "Martínez",
    phone: "4191046799"
  }
  ]

  create(createEmployeeDto: CreateEmployeeDto) {
    createEmployeeDto.id = this.employees.length + 1;
    this.employees.push(createEmployeeDto)
    return createEmployeeDto 
  }

  findAll() {
    return this.employees

  }

  findOne(id: number) {
    const employee = this.employees.find((employee) => employee.id === id);
    return employee;
  }

  update(id: number, updateEmployeeDto: UpdateEmployeeDto) {
    const employee = this.findOne(id);
    if (!employee) {
      return undefined;
    }

    const updatedEmployee = {
      ...employee,
      ...updateEmployeeDto
    };
    this.employees = this.employees.map((employee) => {
      if (employee.id === id){
        employee = updatedEmployee;
      }
      return employee
    })
    return updatedEmployee
  }

  remove(id: number) {
    this.employees = this.employees.filter((employee) => employee.id != id);
    return this.employees
  }
}
