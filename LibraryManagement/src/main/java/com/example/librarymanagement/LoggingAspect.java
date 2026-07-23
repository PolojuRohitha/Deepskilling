package com.example.librarymanagement;

public class LoggingAspect {

    public Object logExecutionTime(org.aspectj.lang.ProceedingJoinPoint joinPoint)
            throws Throwable {

        long start = System.currentTimeMillis();

        Object result = joinPoint.proceed();

        long end = System.currentTimeMillis();

        System.out.println(
                joinPoint.getSignature().getName()
                        + " executed in "
                        + (end - start)
                        + " ms");

        return result;
    }

    public void beforeAdvice() {
        System.out.println("Before Method Execution");
    }

    public void afterAdvice() {
        System.out.println("After Method Execution");
    }
}