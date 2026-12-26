// Sample study notes, written for this page. Six pages, a few sentences each.
export const passages = [
  'A process is a program that is running. It has its own memory, open files and at least one thread. Threads in the same process share memory, so they can work together quickly, but one bad thread can damage the data of another.',
  'A deadlock happens when two processes each hold a lock and wait for the lock held by the other. Neither can continue. Four conditions are needed: mutual exclusion, hold and wait, no preemption and circular wait. Break one condition and the deadlock cannot happen.',
  'The scheduler decides which process runs next. Round robin gives every process a short time slice in turn. Shortest job first keeps the average waiting time low, but a long job can starve while short jobs keep arriving.',
  'Virtual memory lets a program use more memory than the computer has. Pages that are not needed move to disk. When a program touches a page on disk, a page fault happens and the system loads the page back.',
  'A semaphore is a counter that controls who may enter a critical section. Wait lowers the counter and signal raises it. A mutex is a lock with one owner, and only the owner may unlock it.',
  'A file system maps names to blocks on disk. A journal records each change before it is made. After a crash, the system reads the journal and finishes or undoes the change, so files stay correct.',
];

export const questions = [
  'Which conditions allow deadlock?',
  'What loads pages back from disk?',
  'Why do long jobs starve?',
  'Who won the cricket match?',
];
