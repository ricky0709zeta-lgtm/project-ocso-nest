import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEmployeeDto } from './dto/create-employee.dto.js';
import { UpdateEmployeeDto } from './dto/update-employee.dto.js';
import { v4 as uuidv4 } from 'uuid'

@Injectable()
export class EmployeesService {
  private employees: CreateEmployeeDto[]  = [
  {
    id: uuidv4(),
    name: "Pedro", 
    lastName: "Juárez",
    phone: "4444444444"
  },
  {
    id: uuidv4(),
    name: "Richi",
    lastName: "Martínez",
    phone: "4191046799"
  }
  ]

  create(createEmployeeDto: CreateEmployeeDto) {
    createEmployeeDto.id = uuidv4();
    this.employees.push(createEmployeeDto);
    return createEmployeeDto;
  }

  findAll() {
    return this.employees;

  }

  findOne(id: string) {
    const employee = this.employees.find((employee) => employee.id === id);
    if (!employee) throw new NotFoundException();
    return employee;
  }

  update(id: string, updateEmployeeDto: UpdateEmployeeDto) {
    let employeeToUpdate = this.findOne(id);
    if (!employeeToUpdate) throw new NotFoundException();
    employeeToUpdate = {
      ...employeeToUpdate,
      ...updateEmployeeDto,
    }
    this.employees = this.employees.map((employee) => {
      if(employee.id === id ){
        employee = employeeToUpdate;
      }
      return employee;
    })
    return employeeToUpdate;


  }

  remove(id: string) {
    this.findOne(id);
    this.employees = this.employees.filter((employee) => employee.id != id);
    return this.employees;
  }
} 
