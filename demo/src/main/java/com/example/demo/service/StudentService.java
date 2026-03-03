package com.example.demo.service;

import com.example.demo.model.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface StudentService {

    Student createStudent(Student student);

    Student getStudentById(Long id);

    Page<Student> getAllStudents(Pageable pageable);

    Page<Student> searchStudents(String name, Pageable pageable);

    Student updateStudent(Long id, Student student);

    void deleteStudent(Long id);
}
