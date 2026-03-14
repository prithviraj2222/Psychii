import { useState } from "react";
import "./App.css";
import Question from "./Question";
import Result from "./Result";
import logo from "./images/logo.svg";

const quesSets = {
  teacher: {
    single: [
      {
        text: "1. How often do you feel stressed in daily life?",
        no: 1,
        options: [
          { text: "Rarely, I manage stress well.", points: 4 },
          { text: "Occasionally, but I can handle it.", points: 3 },
          { text: "Often, I feel overwhelmed by stress.", points: 2 },
          { text: "Always, stress controls my life.", points: 1 },
        ],
      },
      {
        text: "2. Do you find it easy to share your feelings with others?",
        no: 2,
        options: [
          {
            text: "Yes, I express myself openly.",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I hesitate to share my emotions.", points: 3 },
          { text: "Often, I keep my feelings to myself.", points: 2 },
          {
            text: "Never, I struggle to express my emotions.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "3. How well do you sleep at night?",
        no: 3,
        options: [
          { text: "I sleep peacefully and wake up refreshed.", points: 4 },
          { text: "I sometimes have trouble falling asleep.", points: 3 },
          { text: "I often wake up feeling tired and restless.", points: 2 },
          { text: "I struggle with sleep almost every night.", points: 1 },
        ],
      },
      {
        text: "4. Do you feel happy and satisfied with your life?",
        no: 4,
        options: [
          { text: "Yes, I feel happy and content.", points: 4 },
          { text: "Mostly, but sometimes I feel dissatisfied.", points: 3 },
          { text: "Often, I feel unhappy and unfulfilled. ", points: 2 },
          { text: "No, I feel sad and dissatisfied with life.", points: 1 },
        ],
      },
      {
        text: "5. How do you handle difficult situations?",
        no: 5,
        options: [
          { text: "I stay calm and look for solutions.", points: 4 },
          { text: "I feel stressed but manage to handle them.", points: 3 },
          { text: "I struggle and get emotionally overwhelmed.", points: 2 },
          { text: "I panic and feel helpless in tough times.", points: 1 },
        ],
      },
      {
        text: "6. How often do you feel lonely or disconnected from others?",
        no: 6,
        options: [
          { text: "Rarely, I have a strong support system.", points: 4 },
          { text: "Sometimes, I feel lonely but manage it.", points: 3 },
          { text: "Often, I feel disconnected and isolated.", points: 2 },
          { text: "Always, I feel completely alone.", points: 1 },
        ],
      },
      {
        text: "7. Do you feel motivated to complete your daily tasks?",
        no: 7,
        options: [
          { text: "Yes, I feel energetic and motivated.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with motivation.",
            points: 3,
          },
          { text: "Often, I feel drained and lack energy.", points: 2 },
          { text: "Never, I feel too exhausted to do anything.", points: 1 },
        ],
      },
      {
        text: "8. How do you react to criticism or negative feedback?",
        no: 8,
        options: [
          {
            text: "I take it positively and learn from it.",
            points: 4,
            line: "very good",
          },
          { text: "I feel slightly affected but move on.", points: 3 },
          { text: "I take it personally and feel hurt.", points: 2 },
          {
            text: "I feel completely discouraged and lose confidence.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "9. Do you feel physically and mentally exhausted often?",
        no: 9,
        options: [
          { text: "No, I feel fresh and energetic.", points: 4 },
          { text: "Sometimes, but I manage my energy well.", points: 3 },
          { text: "Often, I feel drained and tired.", points: 2 },
          { text: "Always, I feel completely exhausted.", points: 1 },
        ],
      },
      {
        text: "10. How do you cope with failure or setbacks?",
        no: 10,
        options: [
          { text: "I see them as learning experiences.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          { text: "I struggle to recover from failures.", points: 2 },
          { text: "I feel hopeless and unable to try again.", points: 1 },
        ],
      },
      {
        text: "11. Do you feel happy being single?",
        no: 11,
        options: [
          { text: "Yes, I enjoy my independence and freedom.", points: 4 },
          { text: "Mostly, but sometimes I feel lonely.", points: 3 },
          { text: "Often, I feel like something is missing.", points: 2 },
          { text: "No, I feel unhappy and lonely.", points: 1 },
        ],
      },
      {
        text: "12. How do you handle loneliness as a single person?",
        no: 12,
        options: [
          { text: "I keep myself busy with hobbies and friends.", points: 4 },
          { text: "I sometimes feel lonely but manage it well.", points: 3 },
          { text: "I often struggle with loneliness.", points: 2 },
          { text: "I feel completely alone and isolated.", points: 1 },
        ],
      },
      {
        text: "13. Do you feel pressure from society or family to be in a relationship?",
        no: 13,
        options: [
          { text: "No, I am happy with my current situation.", points: 4 },
          { text: "Sometimes, but I don’t let it affect me much.", points: 3 },
          { text: "Often, I feel pressured to find a partner.", points: 2 },
          { text: "Always, I feel judged and stressed about it.", points: 1 },
        ],
      },
      {
        text: "14. How do you view self-love and personal growth while being single?",
        no: 14,
        options: [
          {
            text: "I focus on self-improvement and growth.",
            points: 4,
            line: "very good",
          },
          { text: "I try to work on myself but struggle at times.", points: 3 },
          { text: "I often feel stuck and unmotivated.", points: 2 },
          {
            text: "I feel like I’m not making any progress in life.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "15. Do you enjoy spending time alone?",
        no: 15,
        options: [
          { text: "Yes, I love my own company. ", points: 4 },
          {
            text: "Sometimes, but I also crave social interaction.",
            points: 3,
          },
          { text: "Often, I feel uncomfortable being alone.", points: 2 },
          { text: "No, I feel anxious and restless when alone.", points: 1 },
        ],
      },
      {
        text: "16. How do you feel about your work-life balance as a teacher?",
        no: 16,
        options: [
          { text: "Very balanced, I manage my time well.", points: 4 },
          {
            text: "Mostly balanced, but sometimes work is stressful.",
            points: 3,
          },
          {
            text: "Often unbalanced, I struggle to find time for myself.",
            points: 2,
          },
          {
            text: "Completely unbalanced, I feel exhausted all the time.",
            points: 1,
          },
        ],
      },
      {
        text: "17. How often do you feel overwhelmed by your teaching responsibilities?",
        no: 17,
        options: [
          {
            text: "Rarely, I enjoy my work and manage well",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, but I find ways to cope.", points: 3 },
          {
            text: "Often, I feel stressed due to workload and pressure.",
            points: 2,
          },
          {
            text: "Always, my job feels overwhelming and exhausting.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "18. Do you feel appreciated and respected as a teacher?",
        no: 18,
        options: [
          { text: "Yes, I feel valued by students and colleagues.", points: 4 },
          { text: "Mostly, but sometimes I feel underappreciated.", points: 3 },
          { text: "Often, I feel like my efforts go unnoticed.", points: 2 },
          {
            text: "No, I feel completely unappreciated in my profession.",
            points: 1,
          },
        ],
      },
      {
        text: "19. How do you handle student behaviour and classroom challenges?",
        no: 19,
        options: [
          {
            text: "I stay patient and handle situations effectively.",
            points: 4,
          },
          { text: "I struggle sometimes but try to manage well.", points: 3 },
          {
            text: "I often feel frustrated and emotionally drained.",
            points: 2,
          },
          {
            text: "I feel completely exhausted dealing with students.",
            points: 1,
          },
        ],
      },
      {
        text: "20. Does your profession impact your mental health positively?",
        no: 20,
        options: [
          {
            text: "Yes, teaching brings me happiness and purpose.",
            points: 4,
            line: "very good",
          },
          { text: "Mostly, but sometimes it causes stress.", points: 3 },
          { text: "Often, my job feels emotionally draining", points: 2 },
          {
            text: "No, my job negatively affects my mental well-being.",
            points: 1,
            line: "very bad",
          },
        ],
      },
    ],
    married: [
      {
        text: "1. How often do you feel stressed in daily life?",
        no: 1,
        options: [
          { text: "Rarely, I manage stress well.", points: 4 },
          { text: "Occasionally, but I can handle it.", points: 3 },
          { text: "Often, I feel overwhelmed by stress.", points: 2 },
          { text: "Always, stress controls my life.", points: 1 },
        ],
      },
      {
        text: "2. Do you find it easy to share your feelings with others?",
        no: 2,
        options: [
          {
            text: "Yes, I express myself openly.",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I hesitate to share my emotions.", points: 3 },
          { text: "Often, I keep my feelings to myself.", points: 2 },
          { text: "Never, I struggle to express my emotions.", points: 1 },
        ],
      },
      {
        text: "3. How well do you sleep at night?",
        no: 3,
        options: [
          { text: "I sleep peacefully and wake up refreshed.", points: 4 },
          { text: "I sometimes have trouble falling asleep.", points: 3 },
          { text: "I often wake up feeling tired and restless.", points: 2 },
          { text: "I struggle with sleep almost every night.", points: 1 },
        ],
      },
      {
        text: "4. Do you feel happy and satisfied with your life?",
        no: 4,
        options: [
          { text: "Yes, I feel happy and content.", points: 4 },
          { text: "Mostly, but sometimes I feel dissatisfied.", points: 3 },
          { text: "Often, I feel unhappy and unfulfilled. ", points: 2 },
          { text: "No, I feel sad and dissatisfied with life.", points: 1 },
        ],
      },
      {
        text: "5. How do you handle difficult situations?",
        no: 5,
        options: [
          { text: "I stay calm and look for solutions.", points: 4 },
          { text: "I feel stressed but manage to handle them.", points: 3 },
          { text: "I struggle and get emotionally overwhelmed.", points: 2 },
          { text: "I panic and feel helpless in tough times.", points: 1 },
        ],
      },
      {
        text: "6. How often do you feel lonely or disconnected from others?",
        no: 6,
        options: [
          { text: "Rarely, I have a strong support system.", points: 4 },
          { text: "Sometimes, I feel lonely but manage it.", points: 3 },
          { text: "Often, I feel disconnected and isolated.", points: 2 },
          { text: "Always, I feel completely alone.", points: 1 },
        ],
      },
      {
        text: "7. Do you feel motivated to complete your daily tasks?",
        no: 7,
        options: [
          { text: "Yes, I feel energetic and motivated.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with motivation.",
            points: 3,
          },
          { text: "Often, I feel drained and lack energy.", points: 2 },
          { text: "Never, I feel too exhausted to do anything.", points: 1 },
        ],
      },
      {
        text: "8. How do you react to criticism or negative feedback?",
        no: 8,
        options: [
          {
            text: "I take it positively and learn from it.",
            points: 4,
            line: "very good",
          },
          { text: "I feel slightly affected but move on.", points: 3 },
          { text: "I take it personally and feel hurt.", points: 2 },
          {
            text: "I feel completely discouraged and lose confidence.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "9. Do you feel physically and mentally exhausted often?",
        no: 9,
        options: [
          { text: "No, I feel fresh and energetic.", points: 4 },
          { text: "Sometimes, but I manage my energy well.", points: 3 },
          { text: "Often, I feel drained and tired.", points: 2 },
          { text: "Always, I feel completely exhausted.", points: 1 },
        ],
      },
      {
        text: "10. How do you cope with failure or setbacks?",
        no: 10,
        options: [
          { text: "I see them as learning experiences.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          { text: "I struggle to recover from failures.", points: 2 },
          { text: "I feel hopeless and unable to try again.", points: 1 },
        ],
      },
      {
        text: "11. How satisfied are you with your relationship?",
        no: 11,
        options: [
          {
            text: "Very satisfied, we have a strong and loving bond.",
            points: 4,
          },
          {
            text: "Mostly satisfied, but we have some ups and downs.",
            points: 3,
          },
          { text: "Sometimes, I feel emotionally disconnected.", points: 2 },
          { text: "Often, I feel unhappy in my relationship.", points: 1 },
        ],
      },
      {
        text: "12.  How do you and your partner handle conflicts?",
        no: 12,
        options: [
          {
            text: "We communicate well and resolve issues peacefully.",
            points: 4,
          },
          { text: "We argue sometimes but always find solutions.", points: 3 },
          {
            text: "We struggle with communication and often fight.",
            points: 2,
          },
          {
            text: "We argue a lot, and it affects our relationship negatively.",
            points: 1,
          },
        ],
      },
      {
        text: "13. Do you feel emotionally supported by your partner?",
        no: 13,
        options: [
          { text: "Yes, my partner is always there for me.", points: 4 },
          { text: "Mostly, but sometimes I feel misunderstood.", points: 3 },
          { text: "Often, I feel emotionally unsupported.", points: 2 },
          { text: "No, I feel lonely even in the relationship.", points: 1 },
        ],
      },
      {
        text: "14. How do you feel about the future of your relationship?",
        no: 14,
        options: [
          {
            text: "Very positive, I see a happy future together.",
            points: 4,
            line: "very good",
          },
          {
            text: "Mostly positive, but we have some uncertainties.",
            points: 3,
          },
          { text: "I am unsure if our relationship will last.", points: 2 },
          {
            text: "I have serious doubts about our future together.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "15. Do you feel your relationship affects your mental health positively?",
        no: 15,
        options: [
          {
            text: "Yes, my relationship brings me happiness and peace.",
            points: 4,
          },
          { text: "Mostly, but sometimes it adds stress.", points: 3 },
          {
            text: "Often, my relationship feels emotionally draining.",
            points: 2,
          },
          {
            text: "No, my relationship is a major source of stress and anxiety.",
            points: 1,
          },
        ],
      },
      {
        text: "16. How do you feel about your work-life balance as a teacher?",
        no: 16,
        options: [
          { text: "Very balanced, I manage my time well.", points: 4 },
          {
            text: "Mostly balanced, but sometimes work is stressful.",
            points: 3,
          },
          {
            text: "Often unbalanced, I struggle to find time for myself.",
            points: 2,
          },
          {
            text: "Completely unbalanced, I feel exhausted all the time.",
            points: 1,
          },
        ],
      },
      {
        text: "17. How often do you feel overwhelmed by your teaching responsibilities?",
        no: 17,
        options: [
          {
            text: "Rarely, I enjoy my work and manage well",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, but I find ways to cope.", points: 3 },
          {
            text: "Often, I feel stressed due to workload and pressure.",
            points: 2,
          },
          {
            text: "Always, my job feels overwhelming and exhausting.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "18. Do you feel appreciated and respected as a teacher?",
        no: 18,
        options: [
          { text: "Yes, I feel valued by students and colleagues.", points: 4 },
          { text: "Mostly, but sometimes I feel underappreciated.", points: 3 },
          { text: "Often, I feel like my efforts go unnoticed.", points: 2 },
          {
            text: "No, I feel completely unappreciated in my profession.",
            points: 1,
          },
        ],
      },
      {
        text: "19. How do you handle student behaviour and classroom challenges?",
        no: 19,
        options: [
          {
            text: "I stay patient and handle situations effectively.",
            points: 4,
          },
          { text: "I struggle sometimes but try to manage well.", points: 3 },
          {
            text: "I often feel frustrated and emotionally drained.",
            points: 2,
          },
          {
            text: "I feel completely exhausted dealing with students.",
            points: 1,
          },
        ],
      },
      {
        text: "20. Does your profession impact your mental health positively?",
        no: 20,
        options: [
          {
            text: "Yes, teaching brings me happiness and purpose.",
            points: 4,
            line: "very good",
          },
          { text: "Mostly, but sometimes it causes stress.", points: 3 },
          { text: "Often, my job feels emotionally draining", points: 2 },
          {
            text: "No, my job negatively affects my mental well-being.",
            points: 1,
            line: "very bad",
          },
        ],
      },
    ],
  },
  student: {
    single: [
      {
        text: "1. How often do you feel stressed in daily life?",
        no: 1,
        options: [
          { text: "Rarely, I manage stress well.", points: 4 },
          { text: "Occasionally, but I can handle it.", points: 3 },
          { text: "Often, I feel overwhelmed by stress.", points: 2 },
          { text: "Always, stress controls my life.", points: 1 },
        ],
      },
      {
        text: "2. Do you find it easy to share your feelings with others?",
        no: 2,
        options: [
          {
            text: "Yes, I express myself openly.",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I hesitate to share my emotions.", points: 3 },
          { text: "Often, I keep my feelings to myself.", points: 2 },
          { text: "Never, I struggle to express my emotions.", points: 1 },
        ],
      },
      {
        text: "3. How well do you sleep at night?",
        no: 3,
        options: [
          { text: "I sleep peacefully and wake up refreshed.", points: 4 },
          { text: "I sometimes have trouble falling asleep.", points: 3 },
          { text: "I often wake up feeling tired and restless.", points: 2 },
          { text: "I struggle with sleep almost every night.", points: 1 },
        ],
      },
      {
        text: "4. Do you feel happy and satisfied with your life?",
        no: 4,
        options: [
          { text: "Yes, I feel happy and content.", points: 4 },
          { text: "Mostly, but sometimes I feel dissatisfied.", points: 3 },
          { text: "Often, I feel unhappy and unfulfilled. ", points: 2 },
          { text: "No, I feel sad and dissatisfied with life.", points: 1 },
        ],
      },
      {
        text: "5. How do you handle difficult situations?",
        no: 5,
        options: [
          { text: "I stay calm and look for solutions.", points: 4 },
          { text: "I feel stressed but manage to handle them.", points: 3 },
          { text: "I struggle and get emotionally overwhelmed.", points: 2 },
          { text: "I panic and feel helpless in tough times.", points: 1 },
        ],
      },
      {
        text: "6. How often do you feel lonely or disconnected from others?",
        no: 6,
        options: [
          { text: "Rarely, I have a strong support system.", points: 4 },
          { text: "Sometimes, I feel lonely but manage it.", points: 3 },
          { text: "Often, I feel disconnected and isolated.", points: 2 },
          { text: "Always, I feel completely alone.", points: 1 },
        ],
      },
      {
        text: "7. Do you feel motivated to complete your daily tasks?",
        no: 7,
        options: [
          { text: "Yes, I feel energetic and motivated.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with motivation.",
            points: 3,
          },
          { text: "Often, I feel drained and lack energy.", points: 2 },
          { text: "Never, I feel too exhausted to do anything.", points: 1 },
        ],
      },
      {
        text: "8. How do you react to criticism or negative feedback?",
        no: 8,
        options: [
          {
            text: "I take it positively and learn from it.",
            points: 4,
            line: "very good",
          },
          { text: "I feel slightly affected but move on.", points: 3 },
          { text: "I take it personally and feel hurt.", points: 2 },
          {
            text: "I feel completely discouraged and lose confidence.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "9. Do you feel physically and mentally exhausted often?",
        no: 9,
        options: [
          { text: "No, I feel fresh and energetic.", points: 4 },
          { text: "Sometimes, but I manage my energy well.", points: 3 },
          { text: "Often, I feel drained and tired.", points: 2 },
          { text: "Always, I feel completely exhausted.", points: 1 },
        ],
      },
      {
        text: "10. How do you cope with failure or setbacks?",
        no: 10,
        options: [
          { text: "I see them as learning experiences.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          { text: "I struggle to recover from failures.", points: 2 },
          { text: "I feel hopeless and unable to try again.", points: 1 },
        ],
      },
      {
        text: "11. Do you feel happy being single?",
        no: 11,
        options: [
          { text: "Yes, I enjoy my independence and freedom.", points: 4 },
          { text: "Mostly, but sometimes I feel lonely.", points: 3 },
          { text: "Often, I feel like something is missing.", points: 2 },
          { text: "No, I feel unhappy and lonely.", points: 1 },
        ],
      },
      {
        text: "12. How do you handle loneliness as a single person?",
        no: 12,
        options: [
          { text: "I keep myself busy with hobbies and friends.", points: 4 },
          { text: "I sometimes feel lonely but manage it well.", points: 3 },
          { text: "I often struggle with loneliness.", points: 2 },
          { text: "I feel completely alone and isolated.", points: 1 },
        ],
      },
      {
        text: "13. Do you feel pressure from society or family to be in a relationship?",
        no: 13,
        options: [
          { text: "No, I am happy with my current situation.", points: 4 },
          { text: "Sometimes, but I don’t let it affect me much.", points: 3 },
          { text: "Often, I feel pressured to find a partner.", points: 2 },
          { text: "Always, I feel judged and stressed about it.", points: 1 },
        ],
      },
      {
        text: "14. How do you view self-love and personal growth while being single?",
        no: 14,
        options: [
          {
            text: "I focus on self-improvement and growth.",
            points: 4,
            line: "very good",
          },
          { text: "I try to work on myself but struggle at times.", points: 3 },
          { text: "I often feel stuck and unmotivated.", points: 2 },
          {
            text: "I feel like I’m not making any progress in life.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "15. Do you enjoy spending time alone?",
        no: 15,
        options: [
          { text: "Yes, I love my own company. ", points: 4 },
          {
            text: "Sometimes, but I also crave social interaction.",
            points: 3,
          },
          { text: "Often, I feel uncomfortable being alone.", points: 2 },
          { text: "No, I feel anxious and restless when alone.", points: 1 },
        ],
      },
      {
        text: "16. How do you feel about your academic performance?",
        no: 16,
        options: [
          {
            text: "I feel confident and satisfied with my studies.",
            points: 4,
          },
          { text: "I do well but sometimes feel pressured.", points: 3 },
          { text: "I often struggle to keep up with studies.", points: 2 },
          { text: "I feel completely overwhelmed and lost.", points: 1 },
        ],
      },
      {
        text: "17. How often do you experience academic stress or anxiety?",
        no: 17,
        options: [
          {
            text: "Rarely, I enjoy my work and manage well",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, but I find ways to cope.", points: 3 },
          {
            text: "Often, I feel overwhelmed by assignments and exams.",
            points: 2,
          },
          {
            text: "Always, academic stress negatively affects my mental health.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "18. Do you feel supported by your teachers and classmates?",
        no: 18,
        options: [
          { text: "Yes, I feel encouraged and supported.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with communication.",
            points: 3,
          },
          { text: "Often, I feel alone in my academic journey.", points: 2 },
          { text: "No, I feel completely unsupported.", points: 1 },
        ],
      },
      {
        text: "19. How do you handle academic failure or setbacks?",
        no: 19,
        options: [
          { text: "I learn from my mistakes and improve.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          {
            text: "I struggle to deal with failure and self-doubt.",
            points: 2,
          },
          {
            text: "I feel hopeless and lose motivation to try again.",
            points: 1,
          },
        ],
      },
      {
        text: "20. How balanced is your student life between studies and personal well-being?",
        no: 20,
        options: [
          {
            text: "Very balanced, I manage my time well.",
            points: 4,
            line: "very good",
          },
          {
            text: "Mostly balanced, but sometimes I feel stressed.",
            points: 3,
          },
          {
            text: "Often unbalanced, I sacrifice my well-being for studies.",
            points: 2,
          },
          {
            text: "Completely unbalanced, I feel exhausted all the time.",
            points: 1,
            line: "very bad",
          },
        ],
      },
    ],
    married: [
      {
        text: "1. How often do you feel stressed in daily life?",
        no: 1,
        options: [
          { text: "Rarely, I manage stress well.", points: 4 },
          { text: "Occasionally, but I can handle it.", points: 3 },
          { text: "Often, I feel overwhelmed by stress.", points: 2 },
          { text: "Always, stress controls my life.", points: 1 },
        ],
      },
      {
        text: "2. Do you find it easy to share your feelings with others?",
        no: 2,
        options: [
          {
            text: "Yes, I express myself openly.",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I hesitate to share my emotions.", points: 3 },
          { text: "Often, I keep my feelings to myself.", points: 2 },
          { text: "Never, I struggle to express my emotions.", points: 1 },
        ],
      },
      {
        text: "3. How well do you sleep at night?",
        no: 3,
        options: [
          { text: "I sleep peacefully and wake up refreshed.", points: 4 },
          { text: "I sometimes have trouble falling asleep.", points: 3 },
          { text: "I often wake up feeling tired and restless.", points: 2 },
          { text: "I struggle with sleep almost every night.", points: 1 },
        ],
      },
      {
        text: "4. Do you feel happy and satisfied with your life?",
        no: 4,
        options: [
          { text: "Yes, I feel happy and content.", points: 4 },
          { text: "Mostly, but sometimes I feel dissatisfied.", points: 3 },
          { text: "Often, I feel unhappy and unfulfilled. ", points: 2 },
          { text: "No, I feel sad and dissatisfied with life.", points: 1 },
        ],
      },
      {
        text: "5. How do you handle difficult situations?",
        no: 5,
        options: [
          { text: "I stay calm and look for solutions.", points: 4 },
          { text: "I feel stressed but manage to handle them.", points: 3 },
          { text: "I struggle and get emotionally overwhelmed.", points: 2 },
          { text: "I panic and feel helpless in tough times.", points: 1 },
        ],
      },
      {
        text: "6. How often do you feel lonely or disconnected from others?",
        no: 6,
        options: [
          { text: "Rarely, I have a strong support system.", points: 4 },
          { text: "Sometimes, I feel lonely but manage it.", points: 3 },
          { text: "Often, I feel disconnected and isolated.", points: 2 },
          { text: "Always, I feel completely alone.", points: 1 },
        ],
      },
      {
        text: "7. Do you feel motivated to complete your daily tasks?",
        no: 7,
        options: [
          { text: "Yes, I feel energetic and motivated.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with motivation.",
            points: 3,
          },
          { text: "Often, I feel drained and lack energy.", points: 2 },
          { text: "Never, I feel too exhausted to do anything.", points: 1 },
        ],
      },
      {
        text: "8. How do you react to criticism or negative feedback?",
        no: 8,
        options: [
          {
            text: "I take it positively and learn from it.",
            points: 4,
            line: "very good",
          },
          { text: "I feel slightly affected but move on.", points: 3 },
          { text: "I take it personally and feel hurt.", points: 2 },
          {
            text: "I feel completely discouraged and lose confidence.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "9. Do you feel physically and mentally exhausted often?",
        no: 9,
        options: [
          { text: "No, I feel fresh and energetic.", points: 4 },
          { text: "Sometimes, but I manage my energy well.", points: 3 },
          { text: "Often, I feel drained and tired.", points: 2 },
          { text: "Always, I feel completely exhausted.", points: 1 },
        ],
      },
      {
        text: "10. How do you cope with failure or setbacks?",
        no: 10,
        options: [
          { text: "I see them as learning experiences.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          { text: "I struggle to recover from failures.", points: 2 },
          { text: "I feel hopeless and unable to try again.", points: 1 },
        ],
      },
      {
        text: "11. How satisfied are you with your relationship?",
        no: 11,
        options: [
          {
            text: "Very satisfied, we have a strong and loving bond.",
            points: 4,
          },
          {
            text: "Mostly satisfied, but we have some ups and downs.",
            points: 3,
          },
          { text: "Sometimes, I feel emotionally disconnected.", points: 2 },
          { text: "Often, I feel unhappy in my relationship.", points: 1 },
        ],
      },
      {
        text: "12.  How do you and your partner handle conflicts?",
        no: 12,
        options: [
          {
            text: "We communicate well and resolve issues peacefully.",
            points: 4,
          },
          { text: "We argue sometimes but always find solutions.", points: 3 },
          {
            text: "We struggle with communication and often fight.",
            points: 2,
          },
          {
            text: "We argue a lot, and it affects our relationship negatively.",
            points: 1,
          },
        ],
      },
      {
        text: "13. Do you feel emotionally supported by your partner?",
        no: 13,
        options: [
          { text: "Yes, my partner is always there for me.", points: 4 },
          { text: "Mostly, but sometimes I feel misunderstood.", points: 3 },
          { text: "Often, I feel emotionally unsupported.", points: 2 },
          { text: "No, I feel lonely even in the relationship.", points: 1 },
        ],
      },
      {
        text: "14. How do you feel about the future of your relationship?",
        no: 14,
        options: [
          {
            text: "Very positive, I see a happy future together.",
            points: 4,
            line: "very good",
          },
          {
            text: "Mostly positive, but we have some uncertainties.",
            points: 3,
          },
          { text: "I am unsure if our relationship will last.", points: 2 },
          {
            text: "I have serious doubts about our future together.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "15. Do you feel your relationship affects your mental health positively?",
        no: 15,
        options: [
          {
            text: "Yes, my relationship brings me happiness and peace.",
            points: 4,
          },
          { text: "Mostly, but sometimes it adds stress.", points: 3 },
          {
            text: "Often, my relationship feels emotionally draining.",
            points: 2,
          },
          {
            text: "No, my relationship is a major source of stress and anxiety.",
            points: 1,
          },
        ],
      },
      {
        text: "16. How do you feel about your academic performance?",
        no: 16,
        options: [
          {
            text: "I feel confident and satisfied with my studies.",
            points: 4,
          },
          { text: "I do well but sometimes feel pressured.", points: 3 },
          { text: "I often struggle to keep up with studies.", points: 2 },
          { text: "I feel completely overwhelmed and lost.", points: 1 },
        ],
      },
      {
        text: "17. How often do you experience academic stress or anxiety?",
        no: 17,
        options: [
          {
            text: "Rarely, I enjoy my work and manage well",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, but I find ways to cope.", points: 3 },
          {
            text: "Often, I feel overwhelmed by assignments and exams.",
            points: 2,
          },
          {
            text: "Always, academic stress negatively affects my mental health.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "18. Do you feel supported by your teachers and classmates?",
        no: 18,
        options: [
          { text: "Yes, I feel encouraged and supported.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with communication.",
            points: 3,
          },
          { text: "Often, I feel alone in my academic journey.", points: 2 },
          { text: "No, I feel completely unsupported.", points: 1 },
        ],
      },
      {
        text: "19. How do you handle academic failure or setbacks?",
        no: 19,
        options: [
          { text: "I learn from my mistakes and improve.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          {
            text: "I struggle to deal with failure and self-doubt.",
            points: 2,
          },
          {
            text: "I feel hopeless and lose motivation to try again.",
            points: 1,
          },
        ],
      },
      {
        text: "20. How balanced is your student life between studies and personal well-being?",
        no: 20,
        options: [
          {
            text: "Very balanced, I manage my time well.",
            points: 4,
            line: "very good",
          },
          {
            text: "Mostly balanced, but sometimes I feel stressed.",
            points: 3,
          },
          {
            text: "Often unbalanced, I sacrifice my well-being for studies.",
            points: 2,
          },
          {
            text: "Completely unbalanced, I feel exhausted all the time.",
            points: 1,
            line: "very bad",
          },
        ],
      },
    ],
  },
  Housewife: {
    single: [
      {
        text: "1. How often do you feel stressed in daily life?",
        no: 1,
        options: [
          { text: "Rarely, I manage stress well.", points: 4 },
          { text: "Occasionally, but I can handle it.", points: 3 },
          { text: "Often, I feel overwhelmed by stress.", points: 2 },
          { text: "Always, stress controls my life.", points: 1 },
        ],
      },
      {
        text: "2. Do you find it easy to share your feelings with others?",
        no: 2,
        options: [
          {
            text: "Yes, I express myself openly.",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I hesitate to share my emotions.", points: 3 },
          { text: "Often, I keep my feelings to myself.", points: 2 },
          { text: "Never, I struggle to express my emotions.", points: 1 },
        ],
      },
      {
        text: "3. How well do you sleep at night?",
        no: 3,
        options: [
          { text: "I sleep peacefully and wake up refreshed.", points: 4 },
          { text: "I sometimes have trouble falling asleep.", points: 3 },
          { text: "I often wake up feeling tired and restless.", points: 2 },
          { text: "I struggle with sleep almost every night.", points: 1 },
        ],
      },
      {
        text: "4. Do you feel happy and satisfied with your life?",
        no: 4,
        options: [
          { text: "Yes, I feel happy and content.", points: 4 },
          { text: "Mostly, but sometimes I feel dissatisfied.", points: 3 },
          { text: "Often, I feel unhappy and unfulfilled. ", points: 2 },
          { text: "No, I feel sad and dissatisfied with life.", points: 1 },
        ],
      },
      {
        text: "5. How do you handle difficult situations?",
        no: 5,
        options: [
          { text: "I stay calm and look for solutions.", points: 4 },
          { text: "I feel stressed but manage to handle them.", points: 3 },
          { text: "I struggle and get emotionally overwhelmed.", points: 2 },
          { text: "I panic and feel helpless in tough times.", points: 1 },
        ],
      },
      {
        text: "6. How often do you feel lonely or disconnected from others?",
        no: 6,
        options: [
          { text: "Rarely, I have a strong support system.", points: 4 },
          { text: "Sometimes, I feel lonely but manage it.", points: 3 },
          { text: "Often, I feel disconnected and isolated.", points: 2 },
          { text: "Always, I feel completely alone.", points: 1 },
        ],
      },
      {
        text: "7. Do you feel motivated to complete your daily tasks?",
        no: 7,
        options: [
          { text: "Yes, I feel energetic and motivated.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with motivation.",
            points: 3,
          },
          { text: "Often, I feel drained and lack energy.", points: 2 },
          { text: "Never, I feel too exhausted to do anything.", points: 1 },
        ],
      },
      {
        text: "8. How do you react to criticism or negative feedback?",
        no: 8,
        options: [
          {
            text: "I take it positively and learn from it.",
            points: 4,
            line: "very good",
          },
          { text: "I feel slightly affected but move on.", points: 3 },
          { text: "I take it personally and feel hurt.", points: 2 },
          {
            text: "I feel completely discouraged and lose confidence.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "9. Do you feel physically and mentally exhausted often?",
        no: 9,
        options: [
          { text: "No, I feel fresh and energetic.", points: 4 },
          { text: "Sometimes, but I manage my energy well.", points: 3 },
          { text: "Often, I feel drained and tired.", points: 2 },
          { text: "Always, I feel completely exhausted.", points: 1 },
        ],
      },
      {
        text: "10. How do you cope with failure or setbacks?",
        no: 10,
        options: [
          { text: "I see them as learning experiences.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          { text: "I struggle to recover from failures.", points: 2 },
          { text: "I feel hopeless and unable to try again.", points: 1 },
        ],
      },
      {
        text: "11. Do you feel happy being single?",
        no: 11,
        options: [
          { text: "Yes, I enjoy my independence and freedom.", points: 4 },
          { text: "Mostly, but sometimes I feel lonely.", points: 3 },
          { text: "Often, I feel like something is missing.", points: 2 },
          { text: "No, I feel unhappy and lonely.", points: 1 },
        ],
      },
      {
        text: "12. How do you handle loneliness as a single person?",
        no: 12,
        options: [
          { text: "I keep myself busy with hobbies and friends.", points: 4 },
          { text: "I sometimes feel lonely but manage it well.", points: 3 },
          { text: "I often struggle with loneliness.", points: 2 },
          { text: "I feel completely alone and isolated.", points: 1 },
        ],
      },
      {
        text: "13. Do you feel pressure from society or family to be in a relationship?",
        no: 13,
        options: [
          { text: "No, I am happy with my current situation.", points: 4 },
          { text: "Sometimes, but I don’t let it affect me much.", points: 3 },
          { text: "Often, I feel pressured to find a partner.", points: 2 },
          { text: "Always, I feel judged and stressed about it.", points: 1 },
        ],
      },
      {
        text: "14. How do you view self-love and personal growth while being single?",
        no: 14,
        options: [
          {
            text: "I focus on self-improvement and growth.",
            points: 4,
            line: "very good",
          },
          { text: "I try to work on myself but struggle at times.", points: 3 },
          { text: "I often feel stuck and unmotivated.", points: 2 },
          {
            text: "I feel like I’m not making any progress in life.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "15. Do you enjoy spending time alone?",
        no: 15,
        options: [
          { text: "Yes, I love my own company. ", points: 4 },
          {
            text: "Sometimes, but I also crave social interaction.",
            points: 3,
          },
          { text: "Often, I feel uncomfortable being alone.", points: 2 },
          { text: "No, I feel anxious and restless when alone.", points: 1 },
        ],
      },
      {
        text: "16. How satisfied are you with your daily routine as a housewife?",
        no: 16,
        options: [
          { text: "Very satisfied, I enjoy my responsibilities.", points: 4 },
          {
            text: "Mostly satisfied, but sometimes it feels repetitive.",
            points: 3,
          },
          { text: "Often, I feel unappreciated and exhausted.", points: 2 },
          { text: "No, I feel trapped and unhappy in my role.", points: 1 },
        ],
      },
      {
        text: "17. Do you feel that your efforts at home are recognized and appreciated?",
        no: 17,
        options: [
          {
            text: "Yes, my family values and appreciates my work.",
            points: 4,
            line: "very good",
          },
          { text: "Mostly, but sometimes I feel unnoticed.", points: 3 },
          {
            text: "Often, I feel like my efforts are taken for granted.",
            points: 2,
          },
          {
            text: "No, I feel completely unappreciated and ignored.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "18. How do you manage stress related to household responsibilities?",
        no: 18,
        options: [
          { text: "I stay positive and find ways to relax. ", points: 4 },
          { text: "I sometimes feel stressed but manage it well.", points: 3 },
          { text: "Often, I feel overwhelmed and exhausted.", points: 2 },
          {
            text: "I feel completely stressed and emotionally drained.",
            points: 1,
          },
        ],
      },
      {
        text: "19. Do you get enough time for self-care and personal growth?",
        no: 19,
        options: [
          { text: "Yes, I take time for myself regularly. ", points: 4 },
          {
            text: "Sometimes, but I struggle to find personal time.",
            points: 3,
          },
          { text: "Often, I feel like I have no time for myself.", points: 2 },
          {
            text: "No, I feel like I have lost myself in responsibilities.",
            points: 1,
          },
        ],
      },
      {
        text: "20. How do you feel about your overall mental well-being as a housewife?",
        no: 20,
        options: [
          {
            text: "I feel emotionally strong and happy. ",
            points: 4,
            line: "very good",
          },
          { text: "Mostly stable, but sometimes I struggle.", points: 3 },
          { text: "Often, I feel emotionally exhausted.", points: 2 },
          {
            text: "I feel constantly overwhelmed and mentally drained.",
            points: 1,
            line: "very bad",
          },
        ],
      },
    ],
    married: [
      {
        text: "1. How often do you feel stressed in daily life?",
        no: 1,
        options: [
          { text: "Rarely, I manage stress well.", points: 4 },
          { text: "Occasionally, but I can handle it.", points: 3 },
          { text: "Often, I feel overwhelmed by stress.", points: 2 },
          { text: "Always, stress controls my life.", points: 1 },
        ],
      },
      {
        text: "2. Do you find it easy to share your feelings with others?",
        no: 2,
        options: [
          {
            text: "Yes, I express myself openly.",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I hesitate to share my emotions.", points: 3 },
          { text: "Often, I keep my feelings to myself.", points: 2 },
          { text: "Never, I struggle to express my emotions.", points: 1 },
        ],
      },
      {
        text: "3. How well do you sleep at night?",
        no: 3,
        options: [
          { text: "I sleep peacefully and wake up refreshed.", points: 4 },
          { text: "I sometimes have trouble falling asleep.", points: 3 },
          { text: "I often wake up feeling tired and restless.", points: 2 },
          { text: "I struggle with sleep almost every night.", points: 1 },
        ],
      },
      {
        text: "4. Do you feel happy and satisfied with your life?",
        no: 4,
        options: [
          { text: "Yes, I feel happy and content.", points: 4 },
          { text: "Mostly, but sometimes I feel dissatisfied.", points: 3 },
          { text: "Often, I feel unhappy and unfulfilled. ", points: 2 },
          { text: "No, I feel sad and dissatisfied with life.", points: 1 },
        ],
      },
      {
        text: "5. How do you handle difficult situations?",
        no: 5,
        options: [
          { text: "I stay calm and look for solutions.", points: 4 },
          { text: "I feel stressed but manage to handle them.", points: 3 },
          { text: "I struggle and get emotionally overwhelmed.", points: 2 },
          { text: "I panic and feel helpless in tough times.", points: 1 },
        ],
      },
      {
        text: "6. How often do you feel lonely or disconnected from others?",
        no: 6,
        options: [
          { text: "Rarely, I have a strong support system.", points: 4 },
          { text: "Sometimes, I feel lonely but manage it.", points: 3 },
          { text: "Often, I feel disconnected and isolated.", points: 2 },
          { text: "Always, I feel completely alone.", points: 1 },
        ],
      },
      {
        text: "7. Do you feel motivated to complete your daily tasks?",
        no: 7,
        options: [
          { text: "Yes, I feel energetic and motivated.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with motivation.",
            points: 3,
          },
          { text: "Often, I feel drained and lack energy.", points: 2 },
          { text: "Never, I feel too exhausted to do anything.", points: 1 },
        ],
      },
      {
        text: "8. How do you react to criticism or negative feedback?",
        no: 8,
        options: [
          {
            text: "I take it positively and learn from it.",
            points: 4,
            line: "very good",
          },
          { text: "I feel slightly affected but move on.", points: 3 },
          { text: "I take it personally and feel hurt.", points: 2 },
          {
            text: "I feel completely discouraged and lose confidence.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "9. Do you feel physically and mentally exhausted often?",
        no: 9,
        options: [
          { text: "No, I feel fresh and energetic.", points: 4 },
          { text: "Sometimes, but I manage my energy well.", points: 3 },
          { text: "Often, I feel drained and tired.", points: 2 },
          { text: "Always, I feel completely exhausted.", points: 1 },
        ],
      },
      {
        text: "10. How do you cope with failure or setbacks?",
        no: 10,
        options: [
          { text: "I see them as learning experiences.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          { text: "I struggle to recover from failures.", points: 2 },
          { text: "I feel hopeless and unable to try again.", points: 1 },
        ],
      },
      {
        text: "11. How satisfied are you with your relationship?",
        no: 11,
        options: [
          {
            text: "Very satisfied, we have a strong and loving bond.",
            points: 4,
          },
          {
            text: "Mostly satisfied, but we have some ups and downs.",
            points: 3,
          },
          { text: "Sometimes, I feel emotionally disconnected.", points: 2 },
          { text: "Often, I feel unhappy in my relationship.", points: 1 },
        ],
      },
      {
        text: "12.  How do you and your partner handle conflicts?",
        no: 12,
        options: [
          {
            text: "We communicate well and resolve issues peacefully.",
            points: 4,
          },
          { text: "We argue sometimes but always find solutions.", points: 3 },
          {
            text: "We struggle with communication and often fight.",
            points: 2,
          },
          {
            text: "We argue a lot, and it affects our relationship negatively.",
            points: 1,
          },
        ],
      },
      {
        text: "13. Do you feel emotionally supported by your partner?",
        no: 13,
        options: [
          { text: "Yes, my partner is always there for me.", points: 4 },
          { text: "Mostly, but sometimes I feel misunderstood.", points: 3 },
          { text: "Often, I feel emotionally unsupported.", points: 2 },
          { text: "No, I feel lonely even in the relationship.", points: 1 },
        ],
      },
      {
        text: "14. How do you feel about the future of your relationship?",
        no: 14,
        options: [
          {
            text: "Very positive, I see a happy future together.",
            points: 4,
            line: "very good",
          },
          {
            text: "Mostly positive, but we have some uncertainties.",
            points: 3,
          },
          { text: "I am unsure if our relationship will last.", points: 2 },
          {
            text: "I have serious doubts about our future together.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "15. Do you feel your relationship affects your mental health positively?",
        no: 15,
        options: [
          {
            text: "Yes, my relationship brings me happiness and peace.",
            points: 4,
          },
          { text: "Mostly, but sometimes it adds stress.", points: 3 },
          {
            text: "Often, my relationship feels emotionally draining.",
            points: 2,
          },
          {
            text: "No, my relationship is a major source of stress and anxiety.",
            points: 1,
          },
        ],
      },
      {
        text: "16. How satisfied are you with your daily routine as a housewife?",
        no: 16,
        options: [
          { text: "Very satisfied, I enjoy my responsibilities.", points: 4 },
          {
            text: "Mostly satisfied, but sometimes it feels repetitive.",
            points: 3,
          },
          { text: "Often, I feel unappreciated and exhausted.", points: 2 },
          { text: "No, I feel trapped and unhappy in my role.", points: 1 },
        ],
      },
      {
        text: "17. Do you feel that your efforts at home are recognized and appreciated?",
        no: 17,
        options: [
          {
            text: "Yes, my family values and appreciates my work.",
            points: 4,
            line: "very good",
          },
          { text: "Mostly, but sometimes I feel unnoticed.", points: 3 },
          {
            text: "Often, I feel like my efforts are taken for granted.",
            points: 2,
          },
          {
            text: "No, I feel completely unappreciated and ignored.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "18. How do you manage stress related to household responsibilities?",
        no: 18,
        options: [
          { text: "I stay positive and find ways to relax. ", points: 4 },
          { text: "I sometimes feel stressed but manage it well.", points: 3 },
          { text: "Often, I feel overwhelmed and exhausted.", points: 2 },
          {
            text: "I feel completely stressed and emotionally drained.",
            points: 1,
          },
        ],
      },
      {
        text: "19. Do you get enough time for self-care and personal growth?",
        no: 19,
        options: [
          { text: "Yes, I take time for myself regularly. ", points: 4 },
          {
            text: "Sometimes, but I struggle to find personal time.",
            points: 3,
          },
          { text: "Often, I feel like I have no time for myself.", points: 2 },
          {
            text: "No, I feel like I have lost myself in responsibilities.",
            points: 1,
          },
        ],
      },
      {
        text: "20. How do you feel about your overall mental well-being as a housewife?",
        no: 20,
        options: [
          {
            text: "I feel emotionally strong and happy. ",
            points: 4,
            line: "very good",
          },
          { text: "Mostly stable, but sometimes I struggle.", points: 3 },
          { text: "Often, I feel emotionally exhausted.", points: 2 },
          {
            text: "I feel constantly overwhelmed and mentally drained.",
            points: 1,
            line: "very bad",
          },
        ],
      },
    ],
  },
  Employee: {
    single: [
      {
        text: "1. How often do you feel stressed in daily life?",
        no: 1,
        options: [
          { text: "Rarely, I manage stress well.", points: 4 },
          { text: "Occasionally, but I can handle it.", points: 3 },
          { text: "Often, I feel overwhelmed by stress.", points: 2 },
          { text: "Always, stress controls my life.", points: 1 },
        ],
      },
      {
        text: "2. Do you find it easy to share your feelings with others?",
        no: 2,
        options: [
          {
            text: "Yes, I express myself openly.",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I hesitate to share my emotions.", points: 3 },
          { text: "Often, I keep my feelings to myself.", points: 2 },
          { text: "Never, I struggle to express my emotions.", points: 1 },
        ],
      },
      {
        text: "3. How well do you sleep at night?",
        no: 3,
        options: [
          { text: "I sleep peacefully and wake up refreshed.", points: 4 },
          { text: "I sometimes have trouble falling asleep.", points: 3 },
          { text: "I often wake up feeling tired and restless.", points: 2 },
          { text: "I struggle with sleep almost every night.", points: 1 },
        ],
      },
      {
        text: "4. Do you feel happy and satisfied with your life?",
        no: 4,
        options: [
          { text: "Yes, I feel happy and content.", points: 4 },
          { text: "Mostly, but sometimes I feel dissatisfied.", points: 3 },
          { text: "Often, I feel unhappy and unfulfilled. ", points: 2 },
          { text: "No, I feel sad and dissatisfied with life.", points: 1 },
        ],
      },
      {
        text: "5. How do you handle difficult situations?",
        no: 5,
        options: [
          { text: "I stay calm and look for solutions.", points: 4 },
          { text: "I feel stressed but manage to handle them.", points: 3 },
          { text: "I struggle and get emotionally overwhelmed.", points: 2 },
          { text: "I panic and feel helpless in tough times.", points: 1 },
        ],
      },
      {
        text: "6. How often do you feel lonely or disconnected from others?",
        no: 6,
        options: [
          { text: "Rarely, I have a strong support system.", points: 4 },
          { text: "Sometimes, I feel lonely but manage it.", points: 3 },
          { text: "Often, I feel disconnected and isolated.", points: 2 },
          { text: "Always, I feel completely alone.", points: 1 },
        ],
      },
      {
        text: "7. Do you feel motivated to complete your daily tasks?",
        no: 7,
        options: [
          { text: "Yes, I feel energetic and motivated.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with motivation.",
            points: 3,
          },
          { text: "Often, I feel drained and lack energy.", points: 2 },
          { text: "Never, I feel too exhausted to do anything.", points: 1 },
        ],
      },
      {
        text: "8. How do you react to criticism or negative feedback?",
        no: 8,
        options: [
          {
            text: "I take it positively and learn from it.",
            points: 4,
            line: "very good",
          },
          { text: "I feel slightly affected but move on.", points: 3 },
          { text: "I take it personally and feel hurt.", points: 2 },
          {
            text: "I feel completely discouraged and lose confidence.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "9. Do you feel physically and mentally exhausted often?",
        no: 9,
        options: [
          { text: "No, I feel fresh and energetic.", points: 4 },
          { text: "Sometimes, but I manage my energy well.", points: 3 },
          { text: "Often, I feel drained and tired.", points: 2 },
          { text: "Always, I feel completely exhausted.", points: 1 },
        ],
      },
      {
        text: "10. How do you cope with failure or setbacks?",
        no: 10,
        options: [
          { text: "I see them as learning experiences.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          { text: "I struggle to recover from failures.", points: 2 },
          { text: "I feel hopeless and unable to try again.", points: 1 },
        ],
      },
      {
        text: "11. Do you feel happy being single?",
        no: 11,
        options: [
          { text: "Yes, I enjoy my independence and freedom.", points: 4 },
          { text: "Mostly, but sometimes I feel lonely.", points: 3 },
          { text: "Often, I feel like something is missing.", points: 2 },
          { text: "No, I feel unhappy and lonely.", points: 1 },
        ],
      },
      {
        text: "12. How do you handle loneliness as a single person?",
        no: 12,
        options: [
          { text: "I keep myself busy with hobbies and friends.", points: 4 },
          { text: "I sometimes feel lonely but manage it well.", points: 3 },
          { text: "I often struggle with loneliness.", points: 2 },
          { text: "I feel completely alone and isolated.", points: 1 },
        ],
      },
      {
        text: "13. Do you feel pressure from society or family to be in a relationship?",
        no: 13,
        options: [
          { text: "No, I am happy with my current situation.", points: 4 },
          { text: "Sometimes, but I don’t let it affect me much.", points: 3 },
          { text: "Often, I feel pressured to find a partner.", points: 2 },
          { text: "Always, I feel judged and stressed about it.", points: 1 },
        ],
      },
      {
        text: "14. How do you view self-love and personal growth while being single?",
        no: 14,
        options: [
          {
            text: "I focus on self-improvement and growth.",
            points: 4,
            line: "very good",
          },
          { text: "I try to work on myself but struggle at times.", points: 3 },
          { text: "I often feel stuck and unmotivated.", points: 2 },
          {
            text: "I feel like I’m not making any progress in life.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "15. Do you enjoy spending time alone?",
        no: 15,
        options: [
          { text: "Yes, I love my own company. ", points: 4 },
          {
            text: "Sometimes, but I also crave social interaction.",
            points: 3,
          },
          { text: "Often, I feel uncomfortable being alone.", points: 2 },
          { text: "No, I feel anxious and restless when alone.", points: 1 },
        ],
      },
      {
        text: "16. How satisfied are you with your job?",
        no: 16,
        options: [
          { text: "Very satisfied, I enjoy my work. ", points: 4 },
          {
            text: "Mostly satisfied, but some aspects are stressful.",
            points: 3,
          },
          { text: "Often, I feel unmotivated and exhausted.", points: 2 },
          { text: "No, I feel completely unhappy in my job.", points: 1 },
        ],
      },
      {
        text: "17. How do you handle workplace stress and pressure?",
        no: 17,
        options: [
          {
            text: "I manage stress well and stay productive. ",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I feel pressured but handle it.", points: 3 },
          { text: "Often, I struggle with stress and deadlines.", points: 2 },
          {
            text: "No, work stress completely overwhelms me.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "18. Do you feel valued and appreciated at your workplace?",
        no: 18,
        options: [
          { text: "Yes, my efforts are recognized and rewarded. ", points: 4 },
          { text: "Mostly, but sometimes I feel undervalued.", points: 3 },
          { text: "Often, I feel like my work goes unnoticed.", points: 2 },
          { text: "No, I feel completely unappreciated.", points: 1 },
        ],
      },
      {
        text: "19. How do you balance your job with your personal life?",
        no: 19,
        options: [
          {
            text: "Very well, I maintain a good work-life balance. ",
            points: 4,
          },
          {
            text: "Mostly, but sometimes work affects my personal life.",
            points: 3,
          },
          { text: "Often, I struggle to find time for myself.", points: 2 },
          { text: "No, my job completely drains my energy.", points: 1 },
        ],
      },
      {
        text: "20. How does your job impact your mental health?",
        no: 20,
        options: [
          {
            text: "Positively, my job gives me purpose and stability. ",
            points: 4,
            line: "very good",
          },
          {
            text: "Mostly positive, but sometimes it causes stress.",
            points: 3,
          },
          {
            text: "Often negative, my job drains my mental energy.",
            points: 2,
          },
          {
            text: "Very negatively, my job affects my overall well-being.",
            points: 1,
            line: "very bad",
          },
        ],
      },
    ],
    married: [
      {
        text: "1. How often do you feel stressed in daily life?",
        no: 1,
        options: [
          { text: "Rarely, I manage stress well.", points: 4 },
          { text: "Occasionally, but I can handle it.", points: 3 },
          { text: "Often, I feel overwhelmed by stress.", points: 2 },
          { text: "Always, stress controls my life.", points: 1 },
        ],
      },
      {
        text: "2. Do you find it easy to share your feelings with others?",
        no: 2,
        options: [
          {
            text: "Yes, I express myself openly.",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I hesitate to share my emotions.", points: 3 },
          { text: "Often, I keep my feelings to myself.", points: 2 },
          { text: "Never, I struggle to express my emotions.", points: 1 },
        ],
      },
      {
        text: "3. How well do you sleep at night?",
        no: 3,
        options: [
          { text: "I sleep peacefully and wake up refreshed.", points: 4 },
          { text: "I sometimes have trouble falling asleep.", points: 3 },
          { text: "I often wake up feeling tired and restless.", points: 2 },
          { text: "I struggle with sleep almost every night.", points: 1 },
        ],
      },
      {
        text: "4. Do you feel happy and satisfied with your life?",
        no: 4,
        options: [
          { text: "Yes, I feel happy and content.", points: 4 },
          { text: "Mostly, but sometimes I feel dissatisfied.", points: 3 },
          { text: "Often, I feel unhappy and unfulfilled. ", points: 2 },
          { text: "No, I feel sad and dissatisfied with life.", points: 1 },
        ],
      },
      {
        text: "5. How do you handle difficult situations?",
        no: 5,
        options: [
          { text: "I stay calm and look for solutions.", points: 4 },
          { text: "I feel stressed but manage to handle them.", points: 3 },
          { text: "I struggle and get emotionally overwhelmed.", points: 2 },
          { text: "I panic and feel helpless in tough times.", points: 1 },
        ],
      },
      {
        text: "6. How often do you feel lonely or disconnected from others?",
        no: 6,
        options: [
          { text: "Rarely, I have a strong support system.", points: 4 },
          { text: "Sometimes, I feel lonely but manage it.", points: 3 },
          { text: "Often, I feel disconnected and isolated.", points: 2 },
          { text: "Always, I feel completely alone.", points: 1 },
        ],
      },
      {
        text: "7. Do you feel motivated to complete your daily tasks?",
        no: 7,
        options: [
          { text: "Yes, I feel energetic and motivated.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with motivation.",
            points: 3,
          },
          { text: "Often, I feel drained and lack energy.", points: 2 },
          { text: "Never, I feel too exhausted to do anything.", points: 1 },
        ],
      },
      {
        text: "8. How do you react to criticism or negative feedback?",
        no: 8,
        options: [
          {
            text: "I take it positively and learn from it.",
            points: 4,
            line: "very good",
          },
          { text: "I feel slightly affected but move on.", points: 3 },
          { text: "I take it personally and feel hurt.", points: 2 },
          {
            text: "I feel completely discouraged and lose confidence.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "9. Do you feel physically and mentally exhausted often?",
        no: 9,
        options: [
          { text: "No, I feel fresh and energetic.", points: 4 },
          { text: "Sometimes, but I manage my energy well.", points: 3 },
          { text: "Often, I feel drained and tired.", points: 2 },
          { text: "Always, I feel completely exhausted.", points: 1 },
        ],
      },
      {
        text: "10. How do you cope with failure or setbacks?",
        no: 10,
        options: [
          { text: "I see them as learning experiences.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          { text: "I struggle to recover from failures.", points: 2 },
          { text: "I feel hopeless and unable to try again.", points: 1 },
        ],
      },
      {
        text: "11. How satisfied are you with your relationship?",
        no: 11,
        options: [
          {
            text: "Very satisfied, we have a strong and loving bond.",
            points: 4,
          },
          {
            text: "Mostly satisfied, but we have some ups and downs.",
            points: 3,
          },
          { text: "Sometimes, I feel emotionally disconnected.", points: 2 },
          { text: "Often, I feel unhappy in my relationship.", points: 1 },
        ],
      },
      {
        text: "12.  How do you and your partner handle conflicts?",
        no: 12,
        options: [
          {
            text: "We communicate well and resolve issues peacefully.",
            points: 4,
          },
          { text: "We argue sometimes but always find solutions.", points: 3 },
          {
            text: "We struggle with communication and often fight.",
            points: 2,
          },
          {
            text: "We argue a lot, and it affects our relationship negatively.",
            points: 1,
          },
        ],
      },
      {
        text: "13. Do you feel emotionally supported by your partner?",
        no: 13,
        options: [
          { text: "Yes, my partner is always there for me.", points: 4 },
          { text: "Mostly, but sometimes I feel misunderstood.", points: 3 },
          { text: "Often, I feel emotionally unsupported.", points: 2 },
          { text: "No, I feel lonely even in the relationship.", points: 1 },
        ],
      },
      {
        text: "14. How do you feel about the future of your relationship?",
        no: 14,
        options: [
          {
            text: "Very positive, I see a happy future together.",
            points: 4,
            line: "very good",
          },
          {
            text: "Mostly positive, but we have some uncertainties.",
            points: 3,
          },
          { text: "I am unsure if our relationship will last.", points: 2 },
          {
            text: "I have serious doubts about our future together.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "15. Do you feel your relationship affects your mental health positively?",
        no: 15,
        options: [
          {
            text: "Yes, my relationship brings me happiness and peace.",
            points: 4,
          },
          { text: "Mostly, but sometimes it adds stress.", points: 3 },
          {
            text: "Often, my relationship feels emotionally draining.",
            points: 2,
          },
          {
            text: "No, my relationship is a major source of stress and anxiety.",
            points: 1,
          },
        ],
      },
      {
        text: "16. How satisfied are you with your job?",
        no: 16,
        options: [
          { text: "Very satisfied, I enjoy my work. ", points: 4 },
          {
            text: "Mostly satisfied, but some aspects are stressful.",
            points: 3,
          },
          { text: "Often, I feel unmotivated and exhausted.", points: 2 },
          { text: "No, I feel completely unhappy in my job.", points: 1 },
        ],
      },
      {
        text: "17. How do you handle workplace stress and pressure?",
        no: 17,
        options: [
          {
            text: "I manage stress well and stay productive. ",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I feel pressured but handle it.", points: 3 },
          { text: "Often, I struggle with stress and deadlines.", points: 2 },
          {
            text: "No, work stress completely overwhelms me.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "18. Do you feel valued and appreciated at your workplace?",
        no: 18,
        options: [
          { text: "Yes, my efforts are recognized and rewarded. ", points: 4 },
          { text: "Mostly, but sometimes I feel undervalued.", points: 3 },
          { text: "Often, I feel like my work goes unnoticed.", points: 2 },
          { text: "No, I feel completely unappreciated.", points: 1 },
        ],
      },
      {
        text: "19. How do you balance your job with your personal life?",
        no: 19,
        options: [
          {
            text: "Very well, I maintain a good work-life balance. ",
            points: 4,
          },
          {
            text: "Mostly, but sometimes work affects my personal life.",
            points: 3,
          },
          { text: "Often, I struggle to find time for myself.", points: 2 },
          { text: "No, my job completely drains my energy.", points: 1 },
        ],
      },
      {
        text: "20. How does your job impact your mental health?",
        no: 20,
        options: [
          {
            text: "Positively, my job gives me purpose and stability. ",
            points: 4,
            line: "very good",
          },
          {
            text: "Mostly positive, but sometimes it causes stress.",
            points: 3,
          },
          {
            text: "Often negative, my job drains my mental energy.",
            points: 2,
          },
          {
            text: "Very negatively, my job affects my overall well-being.",
            points: 1,
            line: "very bad",
          },
        ],
      },
    ],
  },
  Businessperson: {
    single: [
      {
        text: "1. How often do you feel stressed in daily life?",
        no: 1,
        options: [
          { text: "Rarely, I manage stress well.", points: 4 },
          { text: "Occasionally, but I can handle it.", points: 3 },
          { text: "Often, I feel overwhelmed by stress.", points: 2 },
          { text: "Always, stress controls my life.", points: 1 },
        ],
      },
      {
        text: "2. Do you find it easy to share your feelings with others?",
        no: 2,
        options: [
          {
            text: "Yes, I express myself openly.",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I hesitate to share my emotions.", points: 3 },
          { text: "Often, I keep my feelings to myself.", points: 2 },
          { text: "Never, I struggle to express my emotions.", points: 1 },
        ],
      },
      {
        text: "3. How well do you sleep at night?",
        no: 3,
        options: [
          { text: "I sleep peacefully and wake up refreshed.", points: 4 },
          { text: "I sometimes have trouble falling asleep.", points: 3 },
          { text: "I often wake up feeling tired and restless.", points: 2 },
          { text: "I struggle with sleep almost every night.", points: 1 },
        ],
      },
      {
        text: "4. Do you feel happy and satisfied with your life?",
        no: 4,
        options: [
          { text: "Yes, I feel happy and content.", points: 4 },
          { text: "Mostly, but sometimes I feel dissatisfied.", points: 3 },
          { text: "Often, I feel unhappy and unfulfilled. ", points: 2 },
          { text: "No, I feel sad and dissatisfied with life.", points: 1 },
        ],
      },
      {
        text: "5. How do you handle difficult situations?",
        no: 5,
        options: [
          { text: "I stay calm and look for solutions.", points: 4 },
          { text: "I feel stressed but manage to handle them.", points: 3 },
          { text: "I struggle and get emotionally overwhelmed.", points: 2 },
          { text: "I panic and feel helpless in tough times.", points: 1 },
        ],
      },
      {
        text: "6. How often do you feel lonely or disconnected from others?",
        no: 6,
        options: [
          { text: "Rarely, I have a strong support system.", points: 4 },
          { text: "Sometimes, I feel lonely but manage it.", points: 3 },
          { text: "Often, I feel disconnected and isolated.", points: 2 },
          { text: "Always, I feel completely alone.", points: 1 },
        ],
      },
      {
        text: "7. Do you feel motivated to complete your daily tasks?",
        no: 7,
        options: [
          { text: "Yes, I feel energetic and motivated.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with motivation.",
            points: 3,
          },
          { text: "Often, I feel drained and lack energy.", points: 2 },
          { text: "Never, I feel too exhausted to do anything.", points: 1 },
        ],
      },
      {
        text: "8. How do you react to criticism or negative feedback?",
        no: 8,
        options: [
          {
            text: "I take it positively and learn from it.",
            points: 4,
            line: "very good",
          },
          { text: "I feel slightly affected but move on.", points: 3 },
          { text: "I take it personally and feel hurt.", points: 2 },
          {
            text: "I feel completely discouraged and lose confidence.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "9. Do you feel physically and mentally exhausted often?",
        no: 9,
        options: [
          { text: "No, I feel fresh and energetic.", points: 4 },
          { text: "Sometimes, but I manage my energy well.", points: 3 },
          { text: "Often, I feel drained and tired.", points: 2 },
          { text: "Always, I feel completely exhausted.", points: 1 },
        ],
      },
      {
        text: "10. How do you cope with failure or setbacks?",
        no: 10,
        options: [
          { text: "I see them as learning experiences.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          { text: "I struggle to recover from failures.", points: 2 },
          { text: "I feel hopeless and unable to try again.", points: 1 },
        ],
      },
      {
        text: "11. Do you feel happy being single?",
        no: 11,
        options: [
          { text: "Yes, I enjoy my independence and freedom.", points: 4 },
          { text: "Mostly, but sometimes I feel lonely.", points: 3 },
          { text: "Often, I feel like something is missing.", points: 2 },
          { text: "No, I feel unhappy and lonely.", points: 1 },
        ],
      },
      {
        text: "12. How do you handle loneliness as a single person?",
        no: 12,
        options: [
          { text: "I keep myself busy with hobbies and friends.", points: 4 },
          { text: "I sometimes feel lonely but manage it well.", points: 3 },
          { text: "I often struggle with loneliness.", points: 2 },
          { text: "I feel completely alone and isolated.", points: 1 },
        ],
      },
      {
        text: "13. Do you feel pressure from society or family to be in a relationship?",
        no: 13,
        options: [
          { text: "No, I am happy with my current situation.", points: 4 },
          { text: "Sometimes, but I don’t let it affect me much.", points: 3 },
          { text: "Often, I feel pressured to find a partner.", points: 2 },
          { text: "Always, I feel judged and stressed about it.", points: 1 },
        ],
      },
      {
        text: "14. How do you view self-love and personal growth while being single?",
        no: 14,
        options: [
          {
            text: "I focus on self-improvement and growth.",
            points: 4,
            line: "very good",
          },
          { text: "I try to work on myself but struggle at times.", points: 3 },
          { text: "I often feel stuck and unmotivated.", points: 2 },
          {
            text: "I feel like I’m not making any progress in life.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "15. Do you enjoy spending time alone?",
        no: 15,
        options: [
          { text: "Yes, I love my own company. ", points: 4 },
          {
            text: "Sometimes, but I also crave social interaction.",
            points: 3,
          },
          { text: "Often, I feel uncomfortable being alone.", points: 2 },
          { text: "No, I feel anxious and restless when alone.", points: 1 },
        ],
      },
      {
        text: "16.  How do you feel about the success and stability of your business?",
        no: 16,
        options: [
          { text: "Very confident, my business is doing well. ", points: 4 },
          {
            text: "Mostly positive, but sometimes I feel uncertain.",
            points: 3,
          },
          {
            text: "Often worried, I struggle with financial stability.",
            points: 2,
          },
          {
            text: "Completely stressed, I fear failure all the time.",
            points: 1,
          },
        ],
      },
      {
        text: "17. How do you handle financial pressure in your business?",
        no: 17,
        options: [
          {
            text: "I manage finances well and plan ahead. ",
            points: 4,
            line: "very good",
          },
          {
            text: "Sometimes, I feel financial stress but handle it.",
            points: 3,
          },
          { text: "Often, I struggle with financial instability.", points: 2 },
          {
            text: "I feel completely overwhelmed by financial burdens.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "18. Do you feel that running a business affects your personal life?",
        no: 18,
        options: [
          { text: "No, I maintain a good work-life balance. ", points: 4 },
          {
            text: "Sometimes, but I try to balance work and family.",
            points: 3,
          },
          {
            text: "Often, I struggle to spend time with my loved ones.",
            points: 2,
          },
          {
            text: "My business completely consumes my personal life.",
            points: 1,
          },
        ],
      },
      {
        text: "19. How often do you feel stressed or anxious about business challenges?",
        no: 19,
        options: [
          { text: "Rarely, I handle challenges with confidence. ", points: 4 },
          { text: "Sometimes, but I manage my stress well.", points: 3 },
          {
            text: "Often, I feel overwhelmed by competition and risks.",
            points: 2,
          },
          { text: "Always, I feel constant pressure and anxiety.", points: 1 },
        ],
      },
      {
        text: "20. Do you feel mentally and emotionally satisfied with your business journey?",
        no: 20,
        options: [
          {
            text: "Yes, I feel fulfilled and proud of my work. ",
            points: 4,
            line: "very good",
          },
          { text: "Mostly, but sometimes I feel uncertain.", points: 3 },
          { text: "Often, I feel frustrated and unmotivated.", points: 2 },
          {
            text: "No, I feel exhausted and regret my choices.",
            points: 1,
            line: "very bad",
          },
        ],
      },
    ],
    married: [
      {
        text: "1. How often do you feel stressed in daily life?",
        no: 1,
        options: [
          { text: "Rarely, I manage stress well.", points: 4 },
          { text: "Occasionally, but I can handle it.", points: 3 },
          { text: "Often, I feel overwhelmed by stress.", points: 2 },
          { text: "Always, stress controls my life.", points: 1 },
        ],
      },
      {
        text: "2. Do you find it easy to share your feelings with others?",
        no: 2,
        options: [
          {
            text: "Yes, I express myself openly.",
            points: 4,
            line: "very good",
          },
          { text: "Sometimes, I hesitate to share my emotions.", points: 3 },
          { text: "Often, I keep my feelings to myself.", points: 2 },
          { text: "Never, I struggle to express my emotions.", points: 1 },
        ],
      },
      {
        text: "3. How well do you sleep at night?",
        no: 3,
        options: [
          { text: "I sleep peacefully and wake up refreshed.", points: 4 },
          { text: "I sometimes have trouble falling asleep.", points: 3 },
          { text: "I often wake up feeling tired and restless.", points: 2 },
          { text: "I struggle with sleep almost every night.", points: 1 },
        ],
      },
      {
        text: "4. Do you feel happy and satisfied with your life?",
        no: 4,
        options: [
          { text: "Yes, I feel happy and content.", points: 4 },
          { text: "Mostly, but sometimes I feel dissatisfied.", points: 3 },
          { text: "Often, I feel unhappy and unfulfilled. ", points: 2 },
          { text: "No, I feel sad and dissatisfied with life.", points: 1 },
        ],
      },
      {
        text: "5. How do you handle difficult situations?",
        no: 5,
        options: [
          { text: "I stay calm and look for solutions.", points: 4 },
          { text: "I feel stressed but manage to handle them.", points: 3 },
          { text: "I struggle and get emotionally overwhelmed.", points: 2 },
          { text: "I panic and feel helpless in tough times.", points: 1 },
        ],
      },
      {
        text: "6. How often do you feel lonely or disconnected from others?",
        no: 6,
        options: [
          { text: "Rarely, I have a strong support system.", points: 4 },
          { text: "Sometimes, I feel lonely but manage it.", points: 3 },
          { text: "Often, I feel disconnected and isolated.", points: 2 },
          { text: "Always, I feel completely alone.", points: 1 },
        ],
      },
      {
        text: "7. Do you feel motivated to complete your daily tasks?",
        no: 7,
        options: [
          { text: "Yes, I feel energetic and motivated.", points: 4 },
          {
            text: "Mostly, but sometimes I struggle with motivation.",
            points: 3,
          },
          { text: "Often, I feel drained and lack energy.", points: 2 },
          { text: "Never, I feel too exhausted to do anything.", points: 1 },
        ],
      },
      {
        text: "8. How do you react to criticism or negative feedback?",
        no: 8,
        options: [
          {
            text: "I take it positively and learn from it.",
            points: 4,
            line: "very good",
          },
          { text: "I feel slightly affected but move on.", points: 3 },
          { text: "I take it personally and feel hurt.", points: 2 },
          {
            text: "I feel completely discouraged and lose confidence.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "9. Do you feel physically and mentally exhausted often?",
        no: 9,
        options: [
          { text: "No, I feel fresh and energetic.", points: 4 },
          { text: "Sometimes, but I manage my energy well.", points: 3 },
          { text: "Often, I feel drained and tired.", points: 2 },
          { text: "Always, I feel completely exhausted.", points: 1 },
        ],
      },
      {
        text: "10. How do you cope with failure or setbacks?",
        no: 10,
        options: [
          { text: "I see them as learning experiences.", points: 4 },
          { text: "I feel disappointed but try to move forward.", points: 3 },
          { text: "I struggle to recover from failures.", points: 2 },
          { text: "I feel hopeless and unable to try again.", points: 1 },
        ],
      },
      {
        text: "11. How satisfied are you with your relationship?",
        no: 11,
        options: [
          {
            text: "Very satisfied, we have a strong and loving bond.",
            points: 4,
          },
          {
            text: "Mostly satisfied, but we have some ups and downs.",
            points: 3,
          },
          { text: "Sometimes, I feel emotionally disconnected.", points: 2 },
          { text: "Often, I feel unhappy in my relationship.", points: 1 },
        ],
      },
      {
        text: "12.  How do you and your partner handle conflicts?",
        no: 12,
        options: [
          {
            text: "We communicate well and resolve issues peacefully.",
            points: 4,
          },
          { text: "We argue sometimes but always find solutions.", points: 3 },
          {
            text: "We struggle with communication and often fight.",
            points: 2,
          },
          {
            text: "We argue a lot, and it affects our relationship negatively.",
            points: 1,
          },
        ],
      },
      {
        text: "13. Do you feel emotionally supported by your partner?",
        no: 13,
        options: [
          { text: "Yes, my partner is always there for me.", points: 4 },
          { text: "Mostly, but sometimes I feel misunderstood.", points: 3 },
          { text: "Often, I feel emotionally unsupported.", points: 2 },
          { text: "No, I feel lonely even in the relationship.", points: 1 },
        ],
      },
      {
        text: "14. How do you feel about the future of your relationship?",
        no: 14,
        options: [
          {
            text: "Very positive, I see a happy future together.",
            points: 4,
            line: "very good",
          },
          {
            text: "Mostly positive, but we have some uncertainties.",
            points: 3,
          },
          { text: "I am unsure if our relationship will last.", points: 2 },
          {
            text: "I have serious doubts about our future together.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "15. Do you feel your relationship affects your mental health positively?",
        no: 15,
        options: [
          {
            text: "Yes, my relationship brings me happiness and peace.",
            points: 4,
          },
          { text: "Mostly, but sometimes it adds stress.", points: 3 },
          {
            text: "Often, my relationship feels emotionally draining.",
            points: 2,
          },
          {
            text: "No, my relationship is a major source of stress and anxiety.",
            points: 1,
          },
        ],
      },
      {
        text: "16.  How do you feel about the success and stability of your business?",
        no: 16,
        options: [
          { text: "Very confident, my business is doing well. ", points: 4 },
          {
            text: "Mostly positive, but sometimes I feel uncertain.",
            points: 3,
          },
          {
            text: "Often worried, I struggle with financial stability.",
            points: 2,
          },
          {
            text: "Completely stressed, I fear failure all the time.",
            points: 1,
          },
        ],
      },
      {
        text: "17. How do you handle financial pressure in your business?",
        no: 17,
        options: [
          {
            text: "I manage finances well and plan ahead. ",
            points: 4,
            line: "very good",
          },
          {
            text: "Sometimes, I feel financial stress but handle it.",
            points: 3,
          },
          { text: "Often, I struggle with financial instability.", points: 2 },
          {
            text: "I feel completely overwhelmed by financial burdens.",
            points: 1,
            line: "very bad",
          },
        ],
      },
      {
        text: "18. Do you feel that running a business affects your personal life?",
        no: 18,
        options: [
          { text: "No, I maintain a good work-life balance. ", points: 4 },
          {
            text: "Sometimes, but I try to balance work and family.",
            points: 3,
          },
          {
            text: "Often, I struggle to spend time with my loved ones.",
            points: 2,
          },
          {
            text: "My business completely consumes my personal life.",
            points: 1,
          },
        ],
      },
      {
        text: "19. How often do you feel stressed or anxious about business challenges?",
        no: 19,
        options: [
          { text: "Rarely, I handle challenges with confidence. ", points: 4 },
          { text: "Sometimes, but I manage my stress well.", points: 3 },
          {
            text: "Often, I feel overwhelmed by competition and risks.",
            points: 2,
          },
          { text: "Always, I feel constant pressure and anxiety.", points: 1 },
        ],
      },
      {
        text: "20. Do you feel mentally and emotionally satisfied with your business journey?",
        no: 20,
        options: [
          {
            text: "Yes, I feel fulfilled and proud of my work. ",
            points: 4,
            line: "very good",
          },
          { text: "Mostly, but sometimes I feel uncertain.", points: 3 },
          { text: "Often, I feel frustrated and unmotivated.", points: 2 },
          {
            text: "No, I feel exhausted and regret my choices.",
            points: 1,
            line: "very bad",
          },
        ],
      },
    ],
  },
};

const behaviorList = [];

function App() {
  const [curQues, setCurQues] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [started, setStarted] = useState(false);
  const [name, setName] = useState("");
  const [selectProfession, setSelectProfession] = useState("");
  const [selectRelation, setSelectRelation] = useState("");

  const handleNext = (points) => {
    setTotalPoints((prev) => prev + points);
    if (curQues < quesSets[selectProfession][selectRelation].length - 1) {
      setCurQues(curQues + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrev = (points) => {
    setTotalPoints((prev) => prev - points);
    setCurQues(curQues - 1);
  };

  const handleBehavior = (line) => {
    behaviorList.push(line);
  };

  const isQuizStartDisabled = !selectProfession || !selectRelation || !name;

  return (
    <>
          {!started ? (
          <div className="flex flex-col justify-center items-center">
            <img src={logo} alt="logo" className="w-[150px] h-[150px]" />
            <div className="mt-4 mb-8">
            <label htmlFor="name" className="text-xl font-bold mr-2">
              Enter Your Name :
            </label>
            <input
              type="text"
              value={name}
              id="name"
              onChange={(event) => setName(event.target.value)}
              className="rounded-lg bg-white border-3 border-gray-400 hover:border-purple-600 p-1 focus:border-purple-500 focus:outline-none"
            />
            </div>
            <h2 className="text-xl font-bold">Choose Your Proffesion :</h2>
            <div className="flex flex-wrap mt-4 mb-8">
              <div>
                <input
                  type="radio"
                  value="student"
                  id="student"
                  checked={selectProfession === "student"}
                  onChange={(e) => setSelectProfession(e.target.value)}
                  className="hidden peer"
                />
                <label
                  htmlFor="student"
                  className="flex items-center gap-2 p-2 mb-4 cursor-pointer rounded-lg bg-white border-3 border-gray-400 hover:border-purple-600 peer-checked:bg-purple-600 peer-checked:border-purple-600 peer-checked:text-white px-[1rem] mr-4"
                >
                  Student
                </label>
              </div>
              <div>
                <input
                  type="radio"
                  value="teacher"
                  id="teacher"
                  checked={selectProfession === "teacher"}
                  onChange={(e) => setSelectProfession(e.target.value)}
                  className="hidden peer"
                />
                <label
                  htmlFor="teacher"
                  className="flex items-center gap-2 p-2 mb-4 cursor-pointer rounded-lg bg-white border-3 border-gray-400 hover:border-purple-600 peer-checked:bg-purple-600 peer-checked:border-purple-600 peer-checked:text-white px-[1rem] mr-4"
                >
                  Teacher
                </label>
              </div>
  
              <div>
                <input
                  type="radio"
                  value="Housewife"
                  id="housewife"
                  checked={selectProfession === "Housewife"}
                  onChange={(e) => setSelectProfession(e.target.value)}
                  className="hidden peer"
                />
                <label
                  htmlFor="housewife"
                  className="flex items-center gap-2 p-2 mb-4 cursor-pointer rounded-lg bg-white border-3 border-gray-400 hover:border-purple-600 peer-checked:bg-purple-600 peer-checked:border-purple-600 peer-checked:text-white px-[1rem] mr-4"
                >
                  Housewife
                </label>
              </div>
  
              <div>
                <input
                  type="radio"
                  value="Businessperson"
                  id="businessperson"
                  checked={selectProfession === "Businessperson"}
                  onChange={(e) => setSelectProfession(e.target.value)}
                  className="hidden peer"
                />
                <label
                  htmlFor="businessperson"
                  className="flex items-center gap-2 p-2 mb-4 cursor-pointer rounded-lg bg-white border-3 border-gray-400 hover:border-purple-600 peer-checked:bg-purple-600 peer-checked:border-purple-600 peer-checked:text-white px-[1rem] mr-4"
                >
                  Business Owner
                </label>
              </div>
  
              <div>
                <input
                  type="radio"
                  value="Employee"
                  id="employee"
                  checked={selectProfession === "Employee"}
                  onChange={(e) => setSelectProfession(e.target.value)}
                  className="hidden peer"
                />
                <label
                  htmlFor="employee"
                  className="flex items-center gap-2 p-2 mb-4 cursor-pointer rounded-lg bg-white border-3 border-gray-400 hover:border-purple-600 peer-checked:bg-purple-600 peer-checked:border-purple-600 peer-checked:text-white px-[1rem] mr-4"
                >
                  Employee
                </label>
              </div>
            </div>
            <h2 className="text-xl font-bold">Choose Your Relationship Status :</h2>
            <div className="flex flex-wrap mt-4">
            <div>
              <input
                type="radio"
                value="single"
                id="single"
                checked={selectRelation === "single"}
                onChange={(e) => setSelectRelation(e.target.value)}
                className="hidden peer"
              />
              <label
                htmlFor="single"
                className="flex items-center gap-2 p-2 mb-4 cursor-pointer rounded-lg bg-white border-3 border-gray-400 hover:border-purple-600 peer-checked:bg-purple-600 peer-checked:border-purple-600 peer-checked:text-white px-[1rem] mr-4"
              >
                Single
              </label>
            </div>
  
            <div>
              <input
                type="radio"
                value="married"
                id="married"
                checked={selectRelation === "married"}
                onChange={(e) => setSelectRelation(e.target.value)}
                className="hidden peer"
              />
              <label
                htmlFor="married"
                className="flex items-center gap-2 p-2 cursor-pointer rounded-lg bg-white border-3 border-gray-400 hover:border-purple-600 peer-checked:bg-purple-600 peer-checked:border-purple-600 peer-checked:text-white px-[1rem] mr-4"
              >
                Couple/Married
              </label>
            </div>
            </div>
            <br />
            <br />
            <button
              onClick={() => setStarted(true)}
              disabled={isQuizStartDisabled}
              className="start_btn bg-purple-600 text-white rounded-lg w-[280px] py-2 text-2xl font-bold"
            >
              START
            </button>
          </div>
        ) : !showResult ? (
          <Question
            data={quesSets[selectProfession][selectRelation][curQues]}
            onNext={handleNext}
            onPrev={handlePrev}
            behavior={handleBehavior}
          />
        ) : (
          <Result
            total={totalPoints}
            max={quesSets[selectProfession][selectRelation].length * 4}
            name={name}
            behavior={behaviorList}
          />
        )
      }
    </>
  );
}

export default App;
